// Installs a download with npm in an empty project, the way the page says, and looks at what tsc and the editor say.
//   node try.mjs <folder with the .tgz files, or the url they are at> <6.0.3 | 7.0.2>
import { execFile } from 'node:child_process'; import { createServer } from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
let [from, version] = process.argv.slice(2);
const run = (exe, args, cwd) => new Promise(r => execFile(exe, args, { cwd, shell: exe === 'npm' && process.platform === 'win32' }, (e, out, err) => r({ code: e ? e.code : 0, out: out + err })));
if (!/^https?:/.test(from)) { // the packages name this address, see release.yml
  const dir = path.resolve(from); from = 'http://localhost:8791';
  await new Promise(r => createServer((q, s) => { const f = path.join(dir, path.basename(q.url)); fs.existsSync(f) ? fs.createReadStream(f).pipe(s) : s.writeHead(404).end(); }).listen(8791, 'localhost', r));
}
const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ts-')));
fs.writeFileSync(path.join(dir, 'package.json'), '{"name":"demo","private":true}');
fs.writeFileSync(path.join(dir, 'tsconfig.json'), '{"compilerOptions":{"strict":true,"noEmit":true,"types":[]},"files":["a.ts"]}');
fs.writeFileSync(path.join(dir, 'a.ts'), `// @ts-ignore-start
import { a } from "not-installed";
import { b } from "also-not-installed";
// @ts-ignore-end
// @ts-ignore TS2322
const c: number = "x";
// @ts-ignore TS2345
const d: number = "y";
export { a, b, c, d };
`);
const i = await run('npm', ['install', '-D', `typescript@${from}/typescript-${version}.tgz`], dir); console.log(i.out.trim()); if (i.code) process.exit(1);
const tsc = path.join(dir, 'node_modules/typescript/bin/tsc');
const v = (await run(process.execPath, [tsc, '-v'], dir)).out.trim(), t = (await run(process.execPath, [tsc, '-p', dir, '--pretty', 'false'], dir)).out.trim();
console.log(`${process.platform}-${process.arch} node ${process.version}\n${v}\n${t}`);
const right = v === `Version ${version}+blocks.1` && t === "a.ts(8,7): error TS2322: Type 'string' is not assignable to type 'number'.";
const e = await run(process.execPath, [path.join(import.meta.dirname, 'editor.mjs'), version[0], dir], dir); console.log(e.out);
console.log(right && !e.code ? 'OK' : 'FAIL'); process.exit(right && !e.code ? 0 : 1);
