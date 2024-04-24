# Local Webhook Deduplication and Retention Guide

## Idempotency Key Selection

- **Automatic HTTP retries:** Key your receiver's deduplication lock on `X-Sunbrook-Delivery-Id`. It remains identical across every retry attempt of the same webhook delivery, while `X-Sunbrook-Delivery-Attempt` increments (`1`, `2`, `3`, ...).
- **Manual replays:** If your ops team later replays a failed webhook after an outage, track `event.id` (`X-Sunbrook-Event-Id`) in your business table so replayed payloads do not double-apply.

## Local Retention Sizing

Choose a local TTL in your partner dedup store long enough to absorb duplicate deliveries without letting key storage grow unbounded:

| Partner Store | Suggested Local Retention | Pruning Mechanism |
|---|---|---|
| Redis `SET NX EX` lock | 72 hours – 7 days | Native key expiry (`EX`) |
| Postgres / MySQL dedup table | 14 – 30 days | Daily partition drop or indexed `DELETE` on `seen_at` |
| Local diagnostic retry log | 7 – 14 days | Ring-buffer cap or scheduled TTL sweep |

## Handling Failed Attempts

Only mark a `X-Sunbrook-Delivery-Id` as permanently committed after your downstream transaction succeeds. If a worker crashes mid-handler and returns `500` or times out, release the in-flight lock so the next retry attempt can execute cleanly.
