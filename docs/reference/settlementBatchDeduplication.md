# Settlement Batch Deduplication and Local Retention

## Two-Level Deduplication for Settlement Webhooks

Wholesale partner receivers handling `settlement.batch_posted` and `settlement.reconciled` webhooks should apply two independent guards:

1. **Delivery-level guard (`X-Sunbrook-Delivery-Id`):** Suppresses duplicate HTTP retry attempts in your short-term retention cache (e.g. `72 hours` in Redis).
2. **Ledger-level guard (`(batchId, topic)`):** Unique constraint in your accounting database retained for at least `30 days` so manual dead-letter replays or out-of-order event stream reconnects never double-post a settlement batch.

## Out-of-Order Delivery Handling

If `settlement.reconciled` arrives while a transient `503` delays `settlement.batch_posted`, hold the reconciliation marker in a pending staging map keyed by `batchId` until the matching `batchSequence` lands, then apply both atomically.

## Storage Interface

Implement a thin `SettlementRetentionLedger` interface (`hasDeliveryId`, `recordBatchTopic`, `pruneBefore`) backed by Postgres, MySQL, DynamoDB, or Redis according to your stack.
