# Exporting Webhook Delivery-Log Retention Archives

## Safe Export Checklist

- Export one JSON object per line (NDJSON / JSONL) partitioned by UTC calendar day so 30-day or 90-day local retention pruning drops whole files cleanly.
- Keep only allowlisted `x-sunbrook-*` metadata headers; strip `authorization`, `cookie`, and raw webhook signatures before writing archive files.
- Run `truncateUtf8Preview()` from `@sunbrook/webhooks` (`v2.4.2+`) before writing body snippets to archive files so multi-byte characters stay valid UTF-8.

For Sunbrook server-side delivery ceilings and SLA rules, consult `packages/webhooks/RATE_LIMITS.md`.
