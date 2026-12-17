<!-- modjolt:generated start -->

# microsoft/TypeScript: I want to ignore TypeScript errors in a whole block, with @ts-ignore-start…

**Author not named**

A community mod. Not reviewed by ModJolt. Not endorsed by TypeScript.

I want to ignore TypeScript errors in a whole block, with @ts-ignore-start and @ts-ignore-end, expect errors in a block the same way, and name the error codes I mean

No evidence has been approved.

## Use

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** There is no link to paste. The request appears when the mod is published. Until then this copy is the mod.

To run it yourself: approve it in your own terminal, then `modjolt use`.

Nothing from the mod runs until you approve it in your own terminal. ModJolt is tested with Node.js 20, 22 and 24.

## Share

Nothing is sent until you approve a publish plan in your own terminal. The repository would be under your GitHub account. The description would not call it an official ModJolt mod.

## Where it runs, and what was checked

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. The checks ran the app on the host. | Code: commit `1e4744d68260` (from tag `v7.0.2`), mod content `49a20ec5a5fc`. Environment: macOS 27.3 (Apple silicon), on the host. Checks: blocks-ignore passed, stock-unchanged passed. Date: 2026-12-17. ModJolt 0.4.0-rc.6. |
| Linux | Not recorded. | Not recorded. |

ModJolt has not reviewed this mod. The author's own verification is not assumed: ModJolt runs every check again on your machine when you import it. The checks ran with Node 22.22.1.

## What it does and does not do

It changes these files of microsoft/TypeScript at commit `1e4744d68260` (from tag `v7.0.2`):

- `tsc/internal/ast/ast.go`
- `tsc/internal/compiler/program.go`
- `tsc/internal/diagnostics/diagnostics_generated.go`
- `tsc/internal/diagnostics/extraDiagnosticMessages.json`
- `tsc/internal/scanner/scanner.go`
- `tsc/testdata/baselines/reference/compiler/tsIgnoreBlocks.errors.txt`
- `tsc/testdata/tests/cases/compiler/tsIgnoreBlocks.ts`

| Check | What it shows | Command |
|---|---|---|
| `blocks-ignore` | proof: failed without the mod, passed with it | `sh "$MODJOLT_CHECKS/blocks.sh"` |
| `stock-unchanged` | guard: passed with and without the mod | `sh "$MODJOLT_CHECKS/stock-unchanged.sh"` |

It does not touch your existing copies of TypeScript or their data: your agent fetches a fresh copy. Undo restores code, not data the app stored while the mod ran. A check proves the behaviour it tests, not that the code is safe.

**Safety.** Someone else's code. Its checks, dependency install and build then run in the operating system's sandbox and with no network (the dependency download alone reaches package registries, and runs no scripts; the dependencies' install scripts, the app's own lifecycle scripts such as `prepare`, and builds then run sandboxed without network). The app then runs with your own rights.

## Licence

- Upstream: [microsoft/TypeScript](https://github.com/microsoft/TypeScript), Apache-2.0; its licence file: [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt) (`LICENSE.txt`). The change follows the upstream licence.
- This repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)), unless their creator says otherwise.
- Independent of the microsoft/TypeScript project. Licence notices stay if the credit below is removed.

<!-- modjolt:generated end -->

Made with [ModJolt](https://github.com/modjolt/modjolt). This line may be removed. The licence notice stays.
