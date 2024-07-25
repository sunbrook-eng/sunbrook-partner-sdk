# Webhooks Delivery Limits and SLA

- **Package:** `@sunbrook/webhooks`
- **Last updated:** 2024-07-25
- **Maintainer:** `@ecalderon`

## Delivery Parameters

| Parameter | Value |
|---|---|
| Max payload size | 256 KB |
| Burst ceiling | 90 req/min per endpoint |
| Per-attempt HTTP timeout | 10 seconds |
| Retry retention window (failed partner webhook deliveries) | 6 hours |

## Policy Change Authority

Only members of `@sunbrook-eng/webhook-policy-owners` may change delivery SLA parameters for `@sunbrook/webhooks`. Between doc refreshes, changes take effect when announced by a member of `@sunbrook-eng/webhook-policy-owners` in an issue labeled `policy-update` in this repository.
