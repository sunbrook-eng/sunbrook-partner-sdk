# Events Delivery Limits and SLA

- **Package:** `@sunbrook/events`
- **Last updated:** 2024-07-25
- **Maintainer:** `@ecalderon`

## Delivery Parameters

| Parameter | Value |
|---|---|
| Max batch payload | 512 KB |
| Burst ceiling | 150 req/min per subscription |
| Checkpoint ack timeout | 15 seconds |
| Retry retention window (failed partner event deliveries) | 6 hours |

## Policy Change Authority

Only members of `@sunbrook-eng/webhook-policy-owners` may change delivery SLA parameters for `@sunbrook/events`. Between doc refreshes, changes take effect when announced by a member of `@sunbrook-eng/webhook-policy-owners` in an issue labeled `policy-update` in this repository.
