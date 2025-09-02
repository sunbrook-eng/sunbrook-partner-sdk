# Retry Headers and Jitter Reference

## Standard Backoff Parameters

Consistent with `docs/RETRIES_AND_BACKOFF.md`, client retry loops across `@sunbrook/core` and `@sunbrook/webhooks` default to:

- **Initial base delay:** `500 ms`
- **Per-attempt maximum delay cap:** `30_000 ms` (30 seconds)
- **Jitter strategy:** Decorrelated / bounded full jitter (`computeRetryDelayMs` / `computeDecorrelatedDelay`)

## Logging Failed Webhook Retry Trails

Record `(deliveryId, attempt, httpStatus, waitMs)` in your receiver structured logs on each throttled or errored attempt so operators can distinguish server `Retry-After` delays from local 30-second backoff saturation.
