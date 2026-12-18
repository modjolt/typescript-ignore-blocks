# TypeScript, with @ts-ignore for a whole block

<!-- modjolt:generated start -->
<img src="images/modjolt-mark.png" alt="ModJolt" width="160">

**Official [ModJolt](https://github.com/modjolt/modjolt) mod.** ModJolt: you describe the feature you want in an app, Claude Code builds it, and ModJolt keeps it working when the app updates. Not endorsed by Microsoft or the TypeScript project.

![VS Code: three imports are underlined in red, ts-ignore-start and ts-ignore-end around them remove the errors, and ts-ignore with the code TS2322 removes one more](images/ignore-blocks.gif)

`@ts-ignore` for a whole block or a group of imports, and for the errors you name. For TypeScript **7.0.2** and **6.0.3**.

[1,829 people asked for blocks](https://github.com/microsoft/TypeScript/issues/19573) and [689 for error codes](https://github.com/microsoft/TypeScript/issues/19139). Both requests have been open since October 2017 (counted on 2026-12-17).

**Try it now.** In your project, TypeScript 7:

```bash
npm install -D typescript@https://github.com/modjolt/typescript-ignore-blocks/releases/download/v1/typescript-7.0.2.tgz
```

or TypeScript 6:

```bash
npm install -D typescript@https://github.com/modjolt/typescript-ignore-blocks/releases/download/v1/typescript-6.0.3.tgz
```

Then `npx tsc` as always. Everything else is the TypeScript you know.

**Asked for in** [TypeScript #19573](https://github.com/microsoft/TypeScript/issues/19573) ([our answer](https://github.com/microsoft/TypeScript/issues/19573#issuecomment-7819316096)), [TypeScript #19139](https://github.com/microsoft/TypeScript/issues/19139).

## Install

**Runs on macOS.** Not tried on Linux yet. Builds the TypeScript 7 compiler with Go 1.26 or newer.

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** Paste:

```text
Give me microsoft/TypeScript with this exact mod: https://github.com/modjolt/typescript-ignore-blocks/tree/3932f35b3cd0dd0367a1320864a01898e1a9b576/ignore-blocks and nothing else. Use ModJolt from its Claude Code plugin; if ModJolt is not installed, stop and ask me to run /plugin install modjolt --marketplace modjolt/modjolt first. Use a fresh copy of the TypeScript version the mod names. TypeScript 7 is built with Go 1.26 or newer, which must be on PATH. Before the import, run modjolt config install "cd tsc && go mod download" and modjolt config build 'cd tsc && go build -trimpath -o "$MODJOLT_BUILD/tsc" ./cmd/tsgo' in that copy. Show me what the mod changes and stop for my own approval before any third-party code runs. Then open the working app.
```

Nothing from the mod runs until you approve it in your own terminal. The link is pinned to commit `3932f35b3cd0dd0367a1320864a01898e1a9b576`.

## What it does and does not do

```ts
// @ts-ignore-start
import { money } from "old-billing";
import { tax } from "old-billing/tax";
// @ts-ignore-end

// @ts-ignore TS2345: their types are wrong, see #412
send(order);
```

| Comment | What it does |
|---|---|
| `@ts-ignore-start` … `@ts-ignore-end` | ignores every error in between |
| `@ts-expect-error-start` … `@ts-expect-error-end` | the same, and tells you when the block has no error left |
| `@ts-ignore TS2345` | ignores only that error on the next line |
| `@ts-expect-error TS2345, TS2554` | expects one of these; any other error is still shown |
| `@ts-ignore-start TS2307` | a block, for that error only |

**All the usual places.** `//` and `/* */` comments, `{/* */}` in JSX, and JavaScript files with `checkJs`. Blocks can be inside blocks. Text after the codes is your reason. `TS2345` and `ts(2345)`, the way VS Code shows it, both work.

**You cannot forget the end.** A start without an end, or an end without a start, is an error.

**In the editor.** For TypeScript 6 in VS Code, set `"js/ts.tsdk.path": "./node_modules/typescript/lib"` in the workspace settings and choose the workspace version with the command TypeScript: Select TypeScript Version. The picture above is VS Code with the 6.0.3 download. For TypeScript 7, Microsoft's extension takes `"js/ts.tsdk.path": "./node_modules/typescript"`; its language server was tested by itself, not inside that extension.

**Good to know.**

- Everyone who checks the project needs this build. Plain `tsc` reads `@ts-ignore-start` as an ordinary `@ts-ignore` for the next line, and shows the rest of the block.
- If a comment in your code already has a code right after `@ts-ignore`, it now counts: other errors on that line appear.
- Error codes can change between TypeScript versions.
- Only type errors are ignored. Syntax errors, and errors about writing `.d.ts` files, are still shown, as with `@ts-ignore` today.
- It is made for 7.0.2 and 6.0.3. To go back, install `typescript@7.0.2` or `typescript@6.0.3`.

**Where the downloads come from.** [A public workflow](https://github.com/modjolt/typescript-ignore-blocks/blob/main/.github/workflows/release.yml) builds them from Microsoft's source and the two patches here ([7.0.2](ignore-blocks/patch.diff), [6.0.3](build/typescript-6.0.3.diff)), then tries them on Linux, Windows and macOS before the release. For version 1, GitHub had no free Mac with Apple silicon, so the same files were tried on one by hand. `gh attestation verify <file> --repo modjolt/typescript-ignore-blocks` shows where a file was built.

**Tests.** TypeScript 6.0.3's own 106,376 tests pass with the patch. TypeScript 7.0.2's compiler and editor tests pass too. On the source of VS Code, both versions report exactly the same errors with and without the patch.

**Earlier work.** Two people wrote this before for older versions: ShuiRuTian ([40267](https://github.com/microsoft/TypeScript/pull/40267)) and mohsen1 ([47193](https://github.com/microsoft/TypeScript/pull/47193)). This is new code, with the comment names people voted for in the request.

**Create.** Ask Claude to extend this mod and keep these checks. That stays on your machine until you share it.

**Share.** A mod you publish is a community mod under your name. It is not an official ModJolt mod.

## Checks and the tested code

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. | 2026-12-17, on a Mac. Code: TypeScript v7.0.2, mod tree `3932f35b3cd0dd0367a1320864a01898e1a9b576`. Evidence: `ignore-blocks/images/ignore-blocks.gif` in that tree. Checks: `blocks-ignore` and `stock-unchanged`. |
| Linux | The app can run on Linux. | Not recorded. |

No Node.js requirement. Builds the TypeScript 7 compiler with Go 1.26 or newer. The npm downloads at the top need no Go and no ModJolt.

## Licence

Independent mod, not endorsed by Microsoft or the TypeScript project; the code change follows TypeScript's Apache-2.0 licence ([UPSTREAM-LICENSE](ignore-blocks/UPSTREAM-LICENSE)); this repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)).

Made with [ModJolt](https://github.com/modjolt/modjolt). Make the feature. Keep the change. Share the feature, not the fork.
<!-- modjolt:generated end -->
