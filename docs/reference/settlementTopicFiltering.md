# Settlement Batch Webhook Topic Filtering

## Isolating Settlement Batches from Order Traffic

High-volume grocery and distributor partners often route `settlement.*` webhook topics into a dedicated worker queue and local retention store so flash-sale `order.created` traffic bursts never delay accounting batch reconciliation:

- Filter explicitly on `["settlement.batch_posted", "settlement.reconciled", "settlement.line_adjusted"]`.
- Track failed settlement deliveries in a separate sliding diagnostic window so a single failed settlement webhook pages finance ops immediately.
- When running manual `@sunbrook/events` dead-letter replays, apply the same topic allowlist before applying ledger updates.
