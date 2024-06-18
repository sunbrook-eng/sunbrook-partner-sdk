# Testing Webhook Payload Caps and Burst Limits

## Pre-Parse Payload Size Checks

Partner receivers should validate UTF-8 byte length before running `JSON.parse()` so oversized or malformed webhook payloads fail fast with HTTP `413`.

- Call `checkContentLengthHeader(req.headers["content-length"])` before buffering.
- Call `assertWebhookPayloadSize(rawBody)` on the buffered `Buffer` or `Uint8Array`.
- Test with multi-byte UTF-8 product descriptions (accented characters, non-Latin scripts) to confirm your middleware measures UTF-8 bytes rather than `string.length`.

## Simulating Burst Limits in CI

Use `BurstLimiter` with small deterministic token-bucket budgets (for example `{ sustainedRpm: 60, burstCap: 3 }` with explicit `nowMs` timestamps) to verify that your worker backs off cleanly on `429` responses without exceeding per-endpoint budgets.
