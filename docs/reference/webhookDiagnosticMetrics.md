# SDK Webhook and Event Diagnostic Metrics Map

## Cross-Package Observability Checklist

| Subsystem | Key Signal | Suggested Diagnostic Window | Companion Doc |
|---|---|---|---|
| `@sunbrook/webhooks` receiver | `transient_5xx` + `throttled_429` share | 15 min & 60 min sliding window | `packages/webhooks/docs/retryTelemetryReference.md` |
| `@sunbrook/webhooks` retention log | Local TTL sweep evictions & queue depth | Daily sweep (`7–30 days` local TTL) | `packages/webhooks/docs/deliveryLogRetention.md` |
| `@sunbrook/events` replay client | Uncommitted batch lag & DLQ replay retries | 15 min sliding window | `packages/events/docs/eventReplayRetention.md` |

For authoritative server-side delivery ceilings and SLA terms, always check `packages/webhooks/RATE_LIMITS.md` and `packages/events/RATE_LIMITS.md`.
