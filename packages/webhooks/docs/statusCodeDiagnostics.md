# Webhook Status-Code Diagnostics (`release/2.3`)

Group failed webhook records in your 60-minute sliding diagnostic window into `throttled_429`, `transient_5xx`, and `client_4xx` buckets. For server-side delivery limits, consult `packages/webhooks/RATE_LIMITS.md`.
