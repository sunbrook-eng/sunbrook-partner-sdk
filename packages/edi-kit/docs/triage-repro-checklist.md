# EDI-856 Bug Report Reproduction Checklist

Before opening an `edi-kit` bug report for `@sunbrook-eng/commerce-backend` triage, please include:

1. **Environment:** exact `@sunbrook/edi-kit` version, Node.js version (`node -v`), and OS.
2. **Minimal EDI-856 snippet:** 10 to 30 segments (`ISA` through `IEA`) demonstrating the behavior using generic sender codes and sample order IDs such as `PARTNER01` and `PO-1001`.
3. **Exact delimiter bytes:** confirm `ISA` element separator (`*`), segment terminator (`~`), and `ISA16` sub-element separator (`:` or `>`).
4. **Expected vs. actual output:** paste the JSON output or thrown error stack from `tokenizeX12Envelope()`.
5. **SSCC / GTIN check:** if reporting a pallet label issue on `MAN*GM`, state whether the barcode carries a leading `(00)` prefix or raw 18 digits.

## Example Sanitized Header

```text
ISA*00*          *00*          *ZZ*SENDER01       *ZZ*RECEIVER01     *240701*0900*U*00401*000000001*0*P*:~
GS*SH*SENDER01*RECEIVER01*20240701*0900*1*X*004010~
ST*856*0001~
BSN*00*ASN-SAMPLE-01*20240701*0855*0001~
```

Reports containing all five items normally complete initial triage within two business days.
