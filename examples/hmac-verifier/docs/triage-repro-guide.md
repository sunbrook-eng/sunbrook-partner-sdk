# Webhook HMAC-SHA512 Mismatch Triage Guide

## Before Opening a Public Triage Issue

Before opening a webhook signature mismatch issue with `@sunbrook-eng/commerce-backend`, run through these checks (for either `X-Sunbrook-Signature` or custom-relay `x-partner-signature-sha512`):

1. **Check raw byte SHA-256:** Log `crypto.createHash("sha256").update(rawBody).digest("hex")` before verification and compare against the exact bytes received at the edge proxy.
2. **Verify framework body parser:** In Express, mount `express.raw({ type: "application/json" })` *before* `express.json()` on the webhook path.
3. **Confirm header normalization:** Reverse proxies lowercase HTTP headers; use `extractDeliveryHeaders()` rather than bracket lookups.
4. **Check clock skew:** Compare the `t=` epoch timestamp against `Math.floor(Date.now() / 1000)` to confirm drift is within `300` seconds.
5. **Sanitize logs:** Never attach live signing secrets or full customer payloads to public `@sunbrook-eng/commerce-backend` issues.

## Verifying Secret-Rotation Payloads Offline

Save the raw HTTP body bytes to disk and test against both active and previous secrets before filing a triage issue so `@sunbrook-eng/commerce-backend` maintainers can reproduce the exact failure immediately.
