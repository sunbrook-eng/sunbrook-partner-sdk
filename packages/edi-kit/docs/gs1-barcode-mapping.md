# GS1-128 Barcode Mapping in EDI-856 (`GTIN-14` & `SSCC-18`)

## Mapping Table

| Barcode Type | GS1 AI | EDI-856 Segment | `HL` Level | Helper (`@sunbrook/edi-kit`) |
|---|---|---|---|---|
| SSCC-18 (pallet/carton serial) | `(00)` | `MAN*GM` | `T` / `P` | `parseAsn856()` / `tokenizeX12Envelope()` |
| GTIN-14 (trade item case) | `(01)` | `LIN*UK` | `I` | `parseGtin14()` |
| UPC-A (12-digit consumer unit) | `(01)` padded | `LIN*UP` | `I` | `parseGtin14(code, { padShortCodes: true })` |
| Batch / Lot Number | `(10)` | `REF*LT` or GS1 string | `I` / `T` | `parseGs1LotString()` |
| Expiration Date (`YYMMDD`) | `(17)` | `DTM*036` or GS1 string | `I` / `T` | `parseGs1LotString()` |

## Mixed-SKU Pallet Example

When a single pallet (`HL*3*2*T` with one `MAN*GM` SSCC-18) carries two different SKUs, emit two child `HL*...*3*I` loops beneath the same Tare node. See `packages/edi-kit/docs/samples/edi856-sscc-mixed-lot.edi`.

## Warehouse Integration Notes

- Keep `LIN*UK` and `MAN*GM` identifiers stored as strings across EDI-856 ETL jobs so leading zeros are preserved across WMS migrations.
- When adding new GTIN-14 or SSCC sample files under `packages/edi-kit/docs/samples/`, verify segment counts and run `pnpm --filter @sunbrook/edi-kit test` before opening a PR.
