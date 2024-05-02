# Retries, Exponential Backoff, and Jitter

Starting in `v1.2.0`, `@sunbrook/core` exports `computeDecorrelatedDelay` and `sleepWithBackoff` so partner integrations do not have to hand-roll retry timers.

## Why Decorrelated Jitter

Fixed exponential delays (`1s, 2s, 4s, 8s`) cause synchronized retry spikes whenever multiple worker pods hit a transient `503` or `429` at the same second. Decorrelated jitter picks each delay uniformly between `baseDelayMs` and `min(maxDelayMs, previousDelayMs * 3)`.

## Recommended Defaults

- `baseDelayMs`: `250` ms for interactive checkout/inventory calls, `500` ms for background syncs.
- `maxDelayMs`: `30_000` ms (30 seconds) so a single request never blocks a worker slot indefinitely.
- `maxAttempts`: `4` total tries before surfacing the error to your dead-letter queue.

## Which Status Codes to Retry

Retry only transport timeouts (`SunbrookTimeoutError`), `429 Too Many Requests`, and `502`/`503`/`504` gateway errors. Never retry `400`, `401`, `403`, `404`, or `422` validation failures.

See `examples/snippets/backoffRetrySnippet.ts` for a full TypeScript example.
