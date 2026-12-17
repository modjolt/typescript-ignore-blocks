// Types in a file the way an editor does, in tsserver (6) or the language server (7), and compares the errors with what tsc prints.
import { spawn, spawnSync } from 'node:child_process'; import { writeFileSync, mkdirSync, rmSync } from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const which = process.argv[2], root = path.resolve(process.argv[3]), dir = path.join(root, 'ed'); mkdirSync(dir, { recursive: true });
const file = path.join(dir, 'e.ts'); writeFileSync(path.join(dir, 'tsconfig.json'), '{"compilerOptions":{"strict":true,"noEmit":true,"types":[]},"files":["e.ts"]}');
let text = 'const a: number = "1";\nconst b: number = "2";\nconst c: number = "3";\nconst d: number = "4";\n';
const steps = [ // [what, line, from column, to column, new text]
  ['start above b', 1, 0, 0, '// @ts-ignore-start\n'], ['end above d', 4, 0, 0, '// @ts-ignore-end\n'], ['code in start', 1, 19, 19, ' TS2554'],
  ['other code', 1, 19, 26, ' TS2322'], ['expect', 1, 0, 19, '// @ts-expect-error-start'], ['expect end', 4, 0, 17, '// @ts-expect-error-end'], ['new line first', 0, 0, 0, '// a comment\n'], ['drop end', 5, 0, 23, '']];
const bin = which === '6' ? [process.execPath, [path.join(root, 'node_modules/typescript/lib/tsserver.js'), '--disableAutomaticTypingAcquisition']] : [process.execPath, [path.join(root, 'node_modules/typescript/bin/tsc'), '--lsp', '--stdio']];
const p = spawn(bin[0], bin[1], { cwd: dir, stdio: ['pipe', 'pipe', 'inherit'] }); let buf = Buffer.alloc(0), seq = 0; const wait = new Map();
const raw = m => { const s = JSON.stringify(m); p.stdin.write(which === '6' ? s + '\n' : `Content-Length: ${Buffer.byteLength(s)}\r\n\r\n${s}`); };
const req = (name, args) => new Promise((ok, no) => { const n = ++seq; wait.set(n, [ok, no]); raw(which === '6' ? { seq: n, type: 'request', command: name, arguments: args } : { jsonrpc: '2.0', id: n, method: name, params: args }); });
const note = (name, args) => raw(which === '6' ? { seq: ++seq, type: 'request', command: name, arguments: args } : { jsonrpc: '2.0', method: name, params: args });
p.stdout.on('data', d => { buf = Buffer.concat([buf, d]); for (;;) { const h = buf.indexOf('\r\n\r\n'); if (h < 0) return; const len = +/Content-Length: (\d+)/i.exec(buf.subarray(0, h))[1]; if (buf.length < h + 4 + len) return; const m = JSON.parse(buf.subarray(h + 4, h + 4 + len)); buf = buf.subarray(h + 4 + len);
  if (which === '6') { if (m.type === 'response' && wait.has(m.request_seq)) wait.get(m.request_seq)[0](m.body); }
  else if (m.method && m.id !== undefined) raw({ jsonrpc: '2.0', id: m.id, result: m.method === 'workspace/configuration' ? m.params.items.map(() => null) : null }); else if (m.id !== undefined && wait.has(m.id)) m.error ? wait.get(m.id)[1](new Error(JSON.stringify(m.error))) : wait.get(m.id)[0](m.result); } });
const uri = pathToFileURL(file).href; writeFileSync(file, text); let v = 1;
if (which === '6') note('open', { file }); else { await req('initialize', { processId: process.pid, rootUri: pathToFileURL(dir).href, capabilities: { textDocument: { diagnostic: {} } } }); note('initialized', {}); note('textDocument/didOpen', { textDocument: { uri, languageId: 'typescript', version: v, text } }); }
const errors = async () => (which === '6' ? (await req('semanticDiagnosticsSync', { file })).map(d => [d.start.line, d.code]) : (await req('textDocument/diagnostic', { textDocument: { uri } })).items.map(d => [d.range.start.line + 1, d.code])).map(String).sort().join(' ');
const tsc = () => { writeFileSync(file, text); const r = spawnSync(process.execPath, [path.join(root, 'node_modules/typescript/bin/tsc'), '-p', dir, '--pretty', 'false'], { encoding: 'utf8' }); return [...r.stdout.matchAll(/\((\d+),\d+\): error TS(\d+)/g)].map(m => m[1] + ',' + m[2]).sort().join(' '); };
let bad = 0; const check = async n => { const e = await errors(), t = tsc(); if (e !== t) bad++; console.log(e === t ? 'ok  ' : 'BAD ', n.padEnd(15), e, e === t ? '' : '| tsc: ' + t); };
await check('no comments');
for (const [name, line, from, to, add] of steps) {
  const lines = text.split('\n'), off = lines.slice(0, line).join('\n').length + (line ? 1 : 0); text = text.slice(0, off + from) + add + text.slice(off + to);
  if (which === '6') note('change', { file, line: line + 1, offset: from + 1, endLine: line + 1, endOffset: to + 1, insertString: add });
  else note('textDocument/didChange', { textDocument: { uri, version: ++v }, contentChanges: [{ range: { start: { line, character: from }, end: { line, character: to } }, text: add }] });
  await check(name);
}
p.kill(); process.exit(bad ? 1 : 0);
