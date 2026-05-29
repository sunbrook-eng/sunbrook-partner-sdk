# Webhook Retry Telemetry Reference (`release/2.4`)

Emit `partner_webhook_deliveries_total{topic,status_bucket}`, `partner_webhook_retry_attempt_histogram{topic}`, and `partner_webhook_retention_evictions_total{store}` without high-cardinality `deliveryId` labels.
