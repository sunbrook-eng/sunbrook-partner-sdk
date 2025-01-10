# Retries and Backoff

Partner receivers and stream consumers should treat transient `429` and `5xx` responses as retryable and apply decorrelated jitter when calling Sunbrook APIs.

## Client Recommendations

- Honor `Retry-After` headers when present (both delta-seconds and HTTP-date formats).
- Start backoff at 500 ms with a 30-second per-attempt cap and decorrelated jitter.
- Make webhook and event handlers idempotent on `X-Sunbrook-Delivery-Id`.

For server-side delivery ceilings, payload caps, and retry retention parameters, see the package-level `RATE_LIMITS.md` in `packages/webhooks/` or `packages/events/`.
