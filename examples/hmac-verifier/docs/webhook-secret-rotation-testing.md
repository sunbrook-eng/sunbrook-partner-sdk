# Local Webhook Secret-Rotation Testing Guide

## Testing Partner Webhook Secret Rollover & Replay Scripts Locally

Before running a partner-side webhook secret rotation or retiring `--replay-v1` replay cron scripts (see `examples/migrations/v1ReplayCliMigration.md`), run `runCliWebhookVerify()` against captured raw JSON request bodies:

1. Capture the exact raw payload bytes to a local temporary file without re-formatting JSON.
2. Verify the signature header (`--algo sha256` or `--algo sha512`) against both `primarySecret` and `previousSecret`.
3. Confirm your receiver accepts retries sharing the same `X-Sunbrook-Delivery-Id` idempotently.

If verification fails on a known-good secret, follow `examples/hmac-verifier/docs/triage-repro-guide.md` before opening a public issue.
