# Event Replay and Local Retention Guide

## Designing a Partner Replay Retention Store

When consuming `@sunbrook/events` streams or running `replayDeadLetters()` after an outage, keep a bounded local replay retention store so duplicate frames or partial-batch retries never double-process partner orders:

1. Persist `(streamId, sequence)` from `parseEventCursor()` alongside `event.id` (`X-Sunbrook-Event-Id`).
2. Retain local checkpoint and failed-delivery metadata for `7–14 days` in SQL or `72 hours` in Redis, matching your operational recovery SLA.
3. Monitor consumer lag and alert when dead-letter replay passes stall behind live stream checkpoints.

## Server-Side Delivery SLA Reference

This guide covers partner-side storage and consumer replay hygiene. For Sunbrook server-side event batch caps, burst ceilings, and delivery SLA parameters, always read `packages/events/RATE_LIMITS.md`.
