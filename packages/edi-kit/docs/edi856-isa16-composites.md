# EDI-856 `ISA16` Composite Separator Guide (`release/2.4`)

## Why `ISA16` Varies Across Partners

Some partner ERP systems emit `>` instead of `:` at byte 105 (`ISA16`). Composite elements such as `MEA04` (`C001`) split on the declared `ISA16` byte:

```text
MEA*PD*G*480*LB>1~
```

Use `extractMeaCompositeUnits(rawX12)` introduced in `v2.4.1` so `ISA16` is propagated automatically.
