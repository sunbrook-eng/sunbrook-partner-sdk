# Draft: Numeric SSCC-18 Encoding Notes

Experimental note testing whether splitting leading zeros from 18-digit SSCC pallet codes helps SQL `BIGINT` ingestion.

## Finding

JavaScript `Number` safely represents integers only up to `9007199254740991` (16 digits). Any SSCC-18 starting with non-zero extension digits (`1` through `9`) rounds silently in `JSON.parse()`, corrupting the barcode identifier.

Conclusion: keep all SSCC-18 values as 18-character strings in EDI-856 JSON samples.
