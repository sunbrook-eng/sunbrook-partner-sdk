# Partner EDI-856 Triage Playbook (`v2.4.2`)

Applies to `@sunbrook/edi-kit` `v2.4.2` (upcoming `v2.5.0` items are tracked in `ROADMAP.md`).

## Fast Triage Routing for EDI-856 & SSCC Tickets

1. **Envelope & delimiter issues (`ISA`, `GS`, `ISA16` `>`):** Reproduce against `packages/edi-kit/docs/samples/edi856-isa16-gt-pallet.edi` using `tokenizeX12Envelope()` and `extractMeaCompositeUnits()`.
2. **Pallet & SSCC-18 structure (`HL*T`, `MAN*GM`, `MAN*CP`):** Confirm the partner's payload preserves 18-digit SSCC strings and follows `packages/edi-kit/docs/sscc18-pallet-guide.md`.
3. **GTIN-14 / UPC-A items (`LIN*UK`, `LIN*UP`):** Point partners to `packages/edi-kit/docs/gs1-barcode-mapping.md` and `parseGtin14()`.
4. **Partner v2 upgrade checks:** Verify Node 20+ ESM imports and `manifest.json` sample checks before filing regressions.
5. **Sample manifest & schema checks:** Verify any new EDI-856 sample interchanges are registered in `packages/edi-kit/docs/samples/manifest.json` and pass `@sunbrook-eng/commerce-backend` schema CI checks.
