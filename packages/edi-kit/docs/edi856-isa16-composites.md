# EDI-856 `ISA16` Composite Separator Guide

## Why `ISA16` Varies Across Partners

Although many retail EDI translators emit `:` at byte 105 (`ISA16`), several grocery ERPs emit `>` instead. Composite elements such as `MEA04` (`C001` Composite Unit of Measure) split on whatever character appears in `ISA16`:

```text
ISA*00*          *00*          *ZZ*SUNBROOKWH01   *ZZ*NORTHCOAST     *260303*0715*^*00501*000004210*0*P*>~
...
MEA*PD*G*480*LB>1~
```

## Parsing Composite Units

Use `extractMeaCompositeUnits(rawX12)` introduced in `v2.4.1` so `>` is propagated automatically from `ISA16` instead of hardcoding `:`.

See `packages/edi-kit/docs/samples/edi856-isa16-gt-pallet.edi` for a complete runnable interchange.
