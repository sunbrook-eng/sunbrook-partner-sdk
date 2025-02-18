# EDI-856 SSCC-18 Pallet Barcode Guide

## SSCC-18 Segment Layout (`MAN*GM`)

In X12 EDI-856 ship notices, pallet-level Serial Shipping Container Codes (SSCC-18) appear inside `MAN` segments with qualifier `GM` (EAN.UCC Serial Shipping Container Code) under a Tare (`HL*...*T`) loop:

```text
HL*3*2*T~
MAN*GM*000081234500000016~
```

Some warehouse label printers emit a human-readable GS1 Application Identifier `(00)` prefix or a 20-digit barcode (`00` + 18-digit SSCC):

```text
MAN*GM*(00)000081234500000016~
```

## Structural Rules for Partner Importers

1. **Always store SSCC as a string:** 18 decimal digits exceed JavaScript's 53-bit `Number.MAX_SAFE_INTEGER` (`9007199254740991`), and leading zeros are significant.
2. **Anatomy of the 18 digits:**
   - Digit 1: Extension digit (`0`–`9`, set by the shipping warehouse).
   - Digits 2–17: GS1 Company Prefix + Serial Reference.
   - Digit 18: GS1 Modulo-10 check digit.
3. **Multiple pallets per order:** Each `HL*...*T` loop carries its own `MAN*GM`; do not overwrite earlier pallets when scanning segments with `tokenizeX12Envelope()`.

## Sample Payloads

- `packages/edi-kit/docs/samples/edi856-sscc-single-pallet.edi`
- `packages/edi-kit/docs/samples/edi856-sscc-multi-pallet.edi`
- `packages/edi-kit/docs/samples/edi856-sscc-expected.json`
