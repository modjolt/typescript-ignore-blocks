TypeScript 7.0.2 and 6.0.3 from Microsoft with one change: `@ts-ignore` and `@ts-expect-error` for a whole block, and for the error codes you name.

```bash
npm install -D typescript@https://github.com/modjolt/typescript-ignore-blocks/releases/download/v1/typescript-7.0.2.tgz
npm install -D typescript@https://github.com/modjolt/typescript-ignore-blocks/releases/download/v1/typescript-6.0.3.tgz
```

To go back: `npm install -D typescript@7.0.2` (or `6.0.3`).

The files were built by [this workflow](https://github.com/modjolt/typescript-ignore-blocks/blob/main/.github/workflows/release.yml) from Microsoft's source and the patches in this repository, and tried on Linux, Windows and macOS (x64 and arm64) before they were released. Check where a file came from with `gh attestation verify <file> --repo modjolt/typescript-ignore-blocks`.

This is not a release by Microsoft.
