# Inbound Webhook Headers Reference

All HTTP webhook deliveries emitted for `@sunbrook/webhooks` consumers carry the following headers (header names are case-insensitive over HTTP/2):

| Header | Stability Across Automatic Retries | Purpose |
|---|---|---|
| `X-Sunbrook-Delivery-Id` | Constant across retries | Primary deduplication key for automatic retry attempts |
| `X-Sunbrook-Delivery-Attempt` | Increments (`1`, `2`, ...) | Attempt counter for local retry diagnostics and logging |
| `X-Sunbrook-Event-Id` | Constant across retries and replays | Canonical business event identifier (`payload.id`) |
| `X-Sunbrook-Timestamp` | Updated per signed attempt | Unix epoch seconds used in the 300-second replay-protection window |
| `X-Sunbrook-Signature` | Recomputed per attempt | HMAC-SHA256 digest over `${timestamp}.${rawBody}` |

## Troubleshooting Missing or Duplicated Headers

- Behind AWS ALB, nginx, or Cloudflare, always read headers through `readWebhookHeader()` from `@sunbrook/webhooks` so mixed-case lookups succeed.
- If a proxy injects duplicate headers with conflicting values, `readRequiredWebhookHeader()` rejects the request with `MalformedHeaderError`.
