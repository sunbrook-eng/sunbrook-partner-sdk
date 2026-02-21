# EventBatcher Diagnostics and Flush Windows

## Tuning `maxBatchSize` and `flushIntervalMs`

- Keep `flushIntervalMs` short (`500`–`2_000` ms) so trailing partial batches flush cleanly during quiet periods and pass an `AbortSignal` on shutdown.
- When forwarding batched payloads downstream, guard UTF-8 byte totals against the `1 MB` (`1_048_576` byte) event batch ceiling documented in `packages/events/RATE_LIMITS.md`.

## Checkpointing Failed Batches

Only advance your saved stream cursor after the entire yielded batch commits to your downstream store. If a batch write errors mid-flush, replay it idempotently using `event.id`.
