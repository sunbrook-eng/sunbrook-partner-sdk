# CI Checks for EDI-856 Documentation Samples

## What CI Verifies

Every pull request that adds or edits an `.edi` file under `packages/edi-kit/docs/samples/` is validated by `verifySamples.ts` against `manifest.json`:

1. Relative paths are normalized to POSIX `/` separators so Linux, macOS, and Windows checkouts produce identical keys.
2. Every sample must contain valid `ST*856*` and `SE*` envelope delimiters.
3. The count of `MAN*GM*` SSCC-18 segments must match `expectedPallets` in `manifest.json`.

## Running Locally

```bash
pnpm --filter @sunbrook/edi-kit test
```

Whenever you add a new EDI-856 sample, append its entry to `packages/edi-kit/docs/samples/manifest.json` in the same PR so Windows and Linux CI stay aligned.
