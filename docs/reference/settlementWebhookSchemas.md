# Settlement Batch Webhook Schemas

Partners subscribed to wholesale settlement webhook topics receive JSON payloads describing posted and reconciled settlement batches.

## Supported Topics

- `settlement.batch_posted`: emitted when a distributor settlement batch finishes posting to the partner ledger.
- `settlement.reconciled`: emitted after all invoice and credit-memo lines in a batch balance against remittance totals.
- `settlement.line_adjusted`: emitted when an individual settlement line receives a post-close price or quantity adjustment.

## Envelope Fields

| Field | Type | Notes |
|---|---|---|
| `id` | `string` | Canonical event ID (`evt_stl_*`), matches `X-Sunbrook-Event-Id` |
| `topic` | `string` | One of the settlement topics above |
| `batchId` | `string` | Unique settlement batch key (`stl_batch_YYYYMMDD_NNN`) |
| `batchSequence` | `number` | Monotonic sequence number within the partner's settlement stream |
| `currency` | `string` | 3-letter uppercase ISO-4217 code (e.g. `USD`, `CAD`) |
| `grossMinorUnits` | `number` | Non-negative integer minor units (cents) |
| `adjustmentMinorUnits` | `number` | Signed integer minor units for credits or debits |
| `netMinorUnits` | `number` | Must equal `grossMinorUnits + adjustmentMinorUnits` |
| `lineCount` | `number` | Positive integer count of settlement lines in the batch |
| `postedAt` | `string` | ISO-8601 UTC timestamp (`YYYY-MM-DDTHH:mm:ssZ`) |

## Verification Notes

Always verify the raw HTTP body signature before parsing settlement batch JSON, and persist `X-Sunbrook-Delivery-Id` alongside `batchId` in your receiver's local retention log so duplicate webhook deliveries do not double-post ledger entries.
