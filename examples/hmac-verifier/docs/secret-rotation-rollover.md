# Partner Webhook Secret Rotation & Key Rollover Guide

## Zero-Downtime Dual-Secret Rollover

When rotating a webhook receiver's shared secret without dropping in-flight deliveries:

1. **Stage dual verification:** Deploy `verifyDualSecretHmac()` with the new secret in `primarySecret` and the active secret in `previousSecret`.
2. **Switch the sender:** Flip your outbound webhook publisher to sign with the new secret and monitor `matchedKeySlot` metrics until `previous` drops to zero.
3. **Retire the old secret:** Remove `previousSecret` from environment configuration after confirming all in-flight retries have drained.

## Observability & Idempotency

- Keep idempotency keyed on `X-Sunbrook-Delivery-Id` throughout the key rollover so retried deliveries do not double-process.
- Log only `matchedKeySlot` (`primary` or `previous`) and `deliveryId`; never log either shared secret.
- Run `examples/hmac-verifier/tests/dualSecretRollover.test.ts` in CI whenever updating your secret-loading middleware.
