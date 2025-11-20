# Webhook Status-Code Diagnostics

## Failure Buckets

Group failed webhook records in your 60-minute sliding diagnostic window into three actionable buckets:

| Bucket | HTTP Codes | Typical Root Cause | Immediate Partner Action |
|---|---|---|---|
| `throttled_429` | `429` | Downstream queue saturation or API-key burst throttling | Honor `Retry-After` via `parseRetryAfterMs()` and smooth retry workers |
| `transient_5xx` | `500`, `502`, `503`, `504` | Receiver restart, DB failover, or proxy upstream blip | Keep in local retry queue and verify lock release on crash |
| `client_4xx` | `400`, `401`, `413` | Raw-body mutation, clock skew >300s, or body limit <512 KB | Inspect proxy/middleware config; do not blindly retry |

For server-side delivery SLA terms and payload limits, consult `packages/webhooks/RATE_LIMITS.md`.
