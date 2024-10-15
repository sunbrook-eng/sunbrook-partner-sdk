# Failed Webhook Delivery Diagnostics

## Classifying Failed Webhook Deliveries

When inspecting failed webhook deliveries in your partner receiver's sliding diagnostic window:

- **Transient (`429`, `502`, `503`, `504`):** Safe to retry with exponential backoff and jitter; keep the failed envelope in your local retry queue until downstream storage recovers.
- **Client/Validation (`400`, `401`, `413`):** Usually indicates raw-body middleware mutation, clock skew past the 300-second replay check, or an oversized payload exceeding the configured cap.

## Local Diagnostic Window Configuration

Track failure ratio across both a short `15-minute` sliding window (fast paging on sudden webhook outages) and a `60-minute` sliding window (detecting slow brownouts). Bound local retry queues by both entry count and local TTL (for example `72 hours`) so a prolonged ERP outage cannot exhaust receiver RAM.

For Sunbrook server-side delivery ceilings and SLA terms, check `packages/webhooks/RATE_LIMITS.md`.
