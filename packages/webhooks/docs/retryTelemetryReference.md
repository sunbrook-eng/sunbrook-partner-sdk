# Webhook Retry Telemetry Reference

## Recommended Partner Receiver Metrics

Emit the following lightweight counters from your `@sunbrook/webhooks` handler so failed delivery spikes surface quickly inside a 15-minute or 60-minute sliding diagnostic window:

- `partner_webhook_deliveries_total{topic,status_bucket}`: total verified deliveries grouped by `ok`, `throttled_429`, `transient_5xx`, and `client_4xx`.
- `partner_webhook_retry_attempt_histogram{topic}`: distribution of `X-Sunbrook-Delivery-Attempt` values seen on incoming webhook calls.
- `partner_webhook_retention_evictions_total{store}`: count of expired local dedup or delivery-log entries pruned per sweep.

Keep per-topic cardinality low (use canonical topic names like `order.created` and `settlement.batch_posted`, never `deliveryId`).
