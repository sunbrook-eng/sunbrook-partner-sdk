# EDI-856 Carrier Routing & `MAN` Qualifier Reference

## Shipment-Level Carrier Segments (`HL*1**S`)

| Segment | Elements | Meaning |
|---|---|---|
| `TD1` | `TD101` packaging, `TD102` lading qty, `TD107` gross weight, `TD108` UOM | Pallet/carton totals (`PLT25`, `CTN25`) |
| `TD5` | `TD502=2`, `TD503` SCAC, `TD504` transport method | 2–4 char carrier SCAC (`ODFL`, `SAIA`, `UPSN`) |
| `REF` | `REF01=BM` (BOL) or `REF01=CN` (PRO/tracking) | Carrier shipment tracking references |

## `MAN` Marks and Numbers Qualifiers

| `MAN01` | Identifier Type | Typical `HL03` Level | Example |
|---|---|---|---|
| `GM` | GS1-128 SSCC-18 pallet/carton serial | `T` or `P` | `MAN*GM*000081234500000115~` |
| `CP` | Carrier-assigned package/PRO tracking ID | `T` or `P` | `MAN*CP*PRO-77482019~` |
| `UC` | UCC/EAN-128 secondary container ID | `P` | `MAN*UC*000081234500009026~` |

## Reading `MAN*GM` and `MAN*CP` Together

When a single `HL*T` loop carries both `MAN*GM` (SSCC-18) and `MAN*CP` (carrier tracking), use `parseAsn856()` for `MAN*GM` pallet SSCC-18 extraction and scan `MAN*CP` tokens from `tokenizeX12Envelope()` separately for carrier tracking lookups (note that `extractPalletLotInfo()` focuses on lot/expiration fields and retains only the last `MAN` mark per `HL` loop). See `packages/edi-kit/docs/samples/edi856-crossdock-sscc.edi`.
