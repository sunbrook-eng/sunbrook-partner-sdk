# HMAC-SHA512 & HMAC-SHA256 Webhook Verifier Example

## Overview

This Node.js 20+ (ESM) example app demonstrates raw-body webhook verification with configurable HMAC algorithms (`sha256` matching standard `@sunbrook/webhooks` payloads, or `sha512` for custom partner relays using `x-partner-signature-sha512`).

## Running Locally

```bash
pnpm --filter @sunbrook-examples/hmac-verifier test
pnpm --filter @sunbrook-examples/hmac-verifier typecheck
```

## Key Verification & Secret-Rotation Rules

1. Always sign and verify the exact raw UTF-8 request `Buffer` before JSON parsing.
2. Enforce timestamp replay tolerance (`toleranceSec`, default `300` seconds).
3. Keep idempotency keyed on `X-Sunbrook-Delivery-Id`, which stays constant across automatic webhook retries.
4. During partner-side secret rotation, validate both primary and previous keys before retiring the older secret.
