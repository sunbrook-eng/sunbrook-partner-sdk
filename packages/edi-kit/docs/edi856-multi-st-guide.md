# Handling Multi-`ST` EDI-856 Interchanges

## Splitting Batched Ship Notices

Distributors frequently group multiple EDI-856 ship notices (`ST*856*0001`..`SE`, `ST*856*0002`..`SE`) inside a single `ISA`/`GS` functional group (`GE*2*...`).

1. Partition tokenized segments at each `ST*856` boundary before matching `HL` parent IDs (because `HL01` restarts at `1` inside each `ST` set).
2. Index `MAN*GM` SSCC-18 pallet numbers per `(BSN02, HL01)` tuple so pallets from the second ship notice never overwrite the first.
3. Verify `GE01` equals the number of `ST`/`SE` transaction sets in the functional group.

## Sample Payload

See `packages/edi-kit/docs/samples/edi856-multi-st-sscc.edi` for a two-set `005010` EDI-856 interchange with distinct `REF*BM` BOLs and `MAN*GM` SSCC-18 pallet identifiers.
