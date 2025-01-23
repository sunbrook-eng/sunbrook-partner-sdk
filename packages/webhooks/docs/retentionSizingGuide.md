# Partner Retention Buffer Sizing Guide

## Estimating Local Memory Overhead

When keeping an in-memory delivery buffer alongside your persistent database log:

- Store only metadata (`deliveryId`, `eventId`, `topic`, `lastStatus`, `attemptCount`, and a truncated UTF-8 preview) in RAM — ~`512 bytes` per entry.
- A `10,000`-entry ring buffer consumes roughly `5 MB` of heap and safely absorbs busy Monday morning bursts.
- Pair your in-memory ring with a `7-day` or `14-day` SQL/Redis purge job for post-incident lookup.

## Related Docs

- Client retry and 30-second backoff cap rules: `docs/RETRIES_AND_BACKOFF.md`
- Server-side delivery ceilings and SLA parameters: `packages/webhooks/RATE_LIMITS.md`
