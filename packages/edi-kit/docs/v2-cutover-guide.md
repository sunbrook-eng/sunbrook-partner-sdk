# `@sunbrook/edi-kit` `v2.0.0` Cutover Guide

Checklist for upgrading `@sunbrook/edi-kit` integrations to `v2.0.0` (targeted for November 21, 2024).

## What Changes in `v2.0.0`

1. **Node.js 20+ required:** Node 18 reaches end-of-life and is dropped across all packages in `sunbrook-partner-sdk`.
2. **Dual ESM/CJS entrypoints:** Import from `@sunbrook/edi-kit` top-level exports instead of reaching into `dist/` internal paths.
3. **Strict Zod models:** Parsed EDI-856 envelope objects validate required `ISA`, `GS`, and `ST` fields via Zod and throw `X12EnvelopeError` with structured issue paths on malformed headers.

## Partner Cutover Checklist

- Pin `@sunbrook/edi-kit@^2.0.0` in a pre-release branch and run your EDI-856 regression suite against `packages/edi-kit/docs/samples/edi856-sotpi-basic.edi`.
- Verify downstream consumers keep tokenized `MAN*GM` SSCC mark strings and `interchangeControlNumber` as strings (see `packages/edi-kit/docs/schemas/edi856-shipment.schema.json`).
- Remove any `node-fetch` polyfills left over from `v1.x`.

## Reporting Regressions

If an existing partner EDI-856 file parses on `v1.4.0` but fails Zod validation on `v2.0.0`, capture a minimal sanitized repro using `packages/edi-kit/docs/triage-repro-checklist.md` and open an issue labeled `edi-kit`.
