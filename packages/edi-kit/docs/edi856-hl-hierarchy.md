# EDI-856 Hierarchical Level (`HL`) Nesting Guide

Reference for X12 `004010` and `005010` EDI-856 Ship Notice / Manifest hierarchical loops in `@sunbrook/edi-kit`.

## Supported Loop Layouts

Sunbrook retail and grocery partners transmit two primary EDI-856 `HL` trees:

1. **`SOTPI` (Shipment -> Order -> Tare -> Pack -> Item):** Used for palletized LTL and full-truckload deliveries. Each `HL*n*parent*T` node carries a `MAN*GM` segment holding an 18-digit SSCC pallet serial.
2. **`SOPI` (Shipment -> Order -> Pack -> Item):** Used for small-parcel or master-carton drops where no pallet tare layer is transmitted. Carton identifiers appear on the `P` level via `MAN*GM` or `MAN*UC`.

## `HL` Element Reference

| Element | Field | Notes |
|---|---|---|
| `HL01` | Hierarchical ID | Monotonic string (`1`, `2`, `3`, ...), unique per `ST`/`SE` set |
| `HL02` | Parent ID | Empty on the root `S` node; must reference an earlier `HL01` |
| `HL03` | Level Code | `S` (Shipment), `O` (Order), `T` (Tare/Pallet), `P` (Pack), `I` (Item) |

## Parsing with `tokenizeX12Envelope()`

```ts
import { readFileSync } from "node:fs";
import { tokenizeX12Envelope } from "@sunbrook/edi-kit";

const raw = readFileSync("packages/edi-kit/docs/samples/edi856-sotpi-basic.edi", "utf8");
const summary = tokenizeX12Envelope(raw);
const hlSegments = summary.segments.filter((seg) => seg.tag === "HL");
console.log(hlSegments.map((s) => s.elements));
```

## Sample Payloads

- `packages/edi-kit/docs/samples/edi856-sotpi-basic.edi` — palletized shipment with one `T` node and `MAN*GM` SSCC mark.
- `packages/edi-kit/docs/samples/edi856-sopi-basic.edi` — carton-only shipment without a `T` node.
