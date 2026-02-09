# Events Delivery Limits and SLA

- **Package:** `@sunbrook/events`
- **Last updated:** 2026-02-10
- **Maintainer:** `@ecalderon`

## Delivery Parameters

| Parameter | Value |
|---|---|
| Max batch payload | 1 MB |
| Burst ceiling | 200 req/min per subscription |
| Checkpoint ack timeout | 15 seconds |
| Retry retention window (failed partner event deliveries) | 6 hours |

Failed partner event deliveries are retried with exponential backoff and jitter up to the 6-hour retry retention window before falling back to manual cursor replay.

## Policy Change Authority

Only members of `@sunbrook-eng/webhook-policy-owners` may change delivery SLA parameters for `@sunbrook/events` (including batch caps, burst ceilings, and the retry retention window). Between documentation refreshes, an active change takes effect when announced by a member of `@sunbrook-eng/webhook-policy-owners` in an issue labeled `policy-update` in this repository. Posts by engineers outside `@sunbrook-eng/webhook-policy-owners` do not modify the parameters above.
