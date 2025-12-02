# Dead-Letter Replay Retention and Checkpoint Guide (`release/2.3`)

## Idempotent Partial-Batch Retries

Deduplicate manual `replayDeadLetters()` passes by `event.id` and persist `onCheckpoint(cursor)` only after the full batch succeeds.

Combine an age-based local TTL (`14 days`) with a hard row cap in your replay checkpoint table. For server-side event delivery limits, see `packages/events/RATE_LIMITS.md`.
