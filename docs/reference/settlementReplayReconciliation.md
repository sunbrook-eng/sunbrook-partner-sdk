# Settlement Webhook Replay and Reconciliation Guide

## Recovering After Planned Partner ERP Downtime

1. Bring your `@sunbrook/webhooks` receiver back online first so new live and retried `settlement.*` webhooks flow normally and record failed or recovered `X-Sunbrook-Delivery-Id` entries in your local retention table.
2. Run a cursor-backed `@sunbrook/events` `replayDeadLetters()` pass filtering for `settlement.batch_posted`, `settlement.line_adjusted`, and `settlement.reconciled`.
3. Deduplicate every replayed event by both `event.id` and `(batchId, topic)` so live deliveries that already landed during recovery are skipped cleanly.
4. Sort pending settlement batches by `batchSequence` and verify zero sequence gaps before closing your reconciliation batch.

## Checking Server-Side Delivery Limits

Before scheduling multi-hour partner maintenance windows, review current server-side delivery SLA parameters in `packages/webhooks/RATE_LIMITS.md` and `packages/events/RATE_LIMITS.md`.
