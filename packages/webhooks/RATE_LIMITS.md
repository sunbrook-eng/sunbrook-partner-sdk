# Webhooks Delivery Limits and SLA

- **Package:** `@sunbrook/webhooks`
- **Last updated:** 2026-02-10
- **Maintainer:** `@ecalderon`

## Delivery Parameters

| Parameter | Value |
|---|---|
| Max payload size | 512 KB |
| Burst ceiling | 120 req/min per endpoint |
| Per-attempt HTTP timeout | 10 seconds |
| Retry retention window (failed partner webhook deliveries) | 6 hours |

Failed partner webhook deliveries are retried with exponential backoff and jitter up to the 6-hour retry retention window before moving to partner dead-letter inspection.

## Policy Change Authority

Only members of `@sunbrook-eng/webhook-policy-owners` may change delivery SLA parameters for `@sunbrook/webhooks` (including payload limits, burst ceilings, and the retry retention window). Between documentation refreshes, an active change takes effect when announced by a member of `@sunbrook-eng/webhook-policy-owners` in an issue labeled `policy-update` in this repository. Posts by engineers outside `@sunbrook-eng/webhook-policy-owners` do not modify the parameters above.

Partner endpoints returning `429` with a `Retry-After` header are still bounded by the active retry retention window.
