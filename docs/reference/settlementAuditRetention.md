# Partner Settlement Webhook Audit-Log Retention Reference

## Separating Short-Term Retry Retention from Audit Archives

Partner receivers handling `settlement.batch_posted` and `settlement.reconciled` webhooks typically maintain two distinct local retention tiers:

1. **Hot retry deduplication store (`72 hours` – `7 days`):** Keyed by `X-Sunbrook-Delivery-Id` to absorb automatic HTTP retries and transient `5xx` stalls.
2. **Cold settlement audit log (`30` – `90 days`):** Append-only accounting audit table storing verified metadata (`deliveryId`, `eventId`, `batchId`, `batchSequence`, `netMinorUnits`, `bodySha256`, `verifiedAtUtc`).

## Header Redaction Before Archiving

Never persist raw `Authorization`, `Cookie`, or signing secret material inside partner audit logs. Retain `X-Sunbrook-Delivery-Id`, `X-Sunbrook-Delivery-Attempt`, `X-Sunbrook-Event-Id`, and `X-Sunbrook-Timestamp` alongside a SHA-256 hash of the verified raw JSON bytes.
