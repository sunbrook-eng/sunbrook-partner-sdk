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

## Parsing X12 810 Invoices (`v2.3.0+`)

Use `parseInvoice810(rawEdi)` to extract `BIG` headers, `IT1` line items, `TXI` tax entries, and `TDS` implied-decimal totals.

- `TDS01` is parsed as exact integer minor units (`totalCents`), preserving sign on credit memos without floating-point precision loss.
- Validate 14-digit item identifiers (`IT1` / `LIN*UK`) with `isValidGtin14()` and `parseGtin14()` before persisting SKU mappings.
- For `856` warehouse barcodes (`MAN02`), `extractPalletLotInfo()` extracts GS1-128 AI `01` (GTIN), AI `10` (batch/lot), and AI `17` (`YYMMDD` expiry).

See `examples/snippets/invoice810Snippet.ts` for a runnable X12 `810` example.
