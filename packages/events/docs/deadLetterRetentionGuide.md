# Dead-Letter Replay Retention and Checkpoint Guide

## Idempotent Partial-Batch Retries

When `replayDeadLetters()` drains a dead-letter event backlog:

- Always deduplicate manual replays by `event.id` (since manual DLQ replays generate a fresh delivery attempt while keeping `event.id` unchanged).
- Persist `onCheckpoint(cursor)` only after all items in the current batch succeed so a mid-page `503` resumes cleanly without skipping uncommitted failed deliveries.

## Bounding Local Checkpoint Retention

Combine an age-based local TTL (`14 days` is a common partner default) with a hard row cap in your replay checkpoint table so old checkpoint rows prune cleanly without exceeding local disk quotas.

For Sunbrook server-side event delivery limits, see `packages/events/RATE_LIMITS.md`.
