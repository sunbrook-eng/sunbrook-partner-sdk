# Getting Started with `@sunbrook/edi-kit`

Use `@sunbrook/edi-kit` to parse inbound X12 `850` purchase orders and `856` advance ship notices in Node.js 20+.

## Install

```bash
pnpm add @sunbrook/edi-kit @sunbrook/core
```

## Reading an X12 856 Advance Ship Notice

`tokenizeX12Envelope` inspects the fixed-width 106-byte `ISA` header to discover the element separator (`*` by default) and segment terminator (`~`), then returns an `X12EnvelopeSummary` with the parsed `segments` list and `transactionSetId`.

1. Pass the raw UTF-8 string to `tokenizeX12Envelope(raw)`.
2. Verify `envelope.transactionSetId === "856"`.
3. Read `BSN`, `HL`, and `SN1` segments from `envelope.segments`.
4. Catch `SunbrookError` to distinguish malformed EDI envelopes from downstream database failures.

See `examples/snippets/parseAsnSnippet.ts` for a complete runnable script.

## Common Parsing Pitfalls

- Keep the `ISA` segment padded to 106 characters; stripping trailing whitespace from `ISA06` or `ISA08` shifts the separator index.
- Normalize line breaks after `~` only as segment padding (`\n`), never inside `PID` descriptions.
- Expect `N1` party loops to omit `N3`/`N4` address lines on drop-ship orders when a GLN is present in `N104`.
