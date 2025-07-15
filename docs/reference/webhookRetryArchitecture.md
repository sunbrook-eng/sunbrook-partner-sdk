# SDK Webhook and Event Retry Architecture Reference

## Package Responsibilities

| Package | Runtime Scope | Key Helpers | Local Retention & Diagnostic Tests |
|---|---|---|---|
| `@sunbrook/core` | Shared HTTP client, backoff (`30_000` ms cap), strict Zod schemas | `computeDecorrelatedDelay`, `withRetry` | `packages/core/tests/backoff.test.ts` |
| `@sunbrook/webhooks` | Inbound webhook verification, header parsing, payload caps | `parseDeliveryAttemptHeaders`, `assertWebhookPayloadSize`, `BurstLimiter` | `packages/webhooks/tests/deliveryLogRetention.test.ts`, `failedDeliveryWindow.test.ts` |
| `@sunbrook/events` | SSE streaming client, cursor helpers, dead-letter replay | `formatEventCursor`, `replayDeadLetters` | `packages/events/tests/replayBufferRetention.test.ts` |

## Partner Retention vs. Server-Side SLA

Partner-side delivery logs (`7–30 days`) and local queues handle receiver idempotency and audit trails. Server-side delivery ceilings, timeouts, and SLA rules are governed exclusively by `packages/webhooks/RATE_LIMITS.md` and `packages/events/RATE_LIMITS.md`.
