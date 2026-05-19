# Webhook Log Redaction and UTF-8 Preview Guide

## Safe Payload Previews in Delivery Logs (`v2.4.2+`)

When logging truncated webhook payload snippets for troubleshooting:

- Use `truncateUtf8Preview(rawBody, maxBytes)` instead of `rawBody.subarray(0, n).toString("utf8")` so multi-byte UTF-8 sequences never split mid-character and break downstream JSON log shippers.
- Cap stored previews to `128–512` bytes per error entry so burst traffic does not inflate log volume.
- Strip signing headers and credentials before persisting diagnostic rows.
