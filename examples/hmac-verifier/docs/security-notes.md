# Webhook Verifier Security Notes (HMAC-SHA256 & HMAC-SHA512)

## Constant-Time Comparison Rules

1. **Validate hex syntax and byte length first:** `Buffer.from(input, "hex")` silently stops at the first non-hex byte, which shrinks the resulting buffer and causes `crypto.timingSafeEqual` to throw `RangeError`.
2. **Never zero-pad mismatched digests:** Padding a short signature buffer masks length mismatches and weakens verification.
3. **Expected digest sizes:**
   - `HMAC-SHA512`: 64 bytes (`128` hex characters).
   - `HMAC-SHA256`: 32 bytes (`64` hex characters).
4. **Never log raw webhook signing secrets:** Redact shared secrets and raw authorization headers before attaching logs to public bug reports.

## Negative Test Expectations

Every partner receiver integrating `examples/hmac-verifier/` should verify in CI that:
- Truncated or odd-length hex signatures return HTTP `401` (`invalid_digest_length`) rather than HTTP `500`.
- Non-hex ASCII payloads return HTTP `401` (`invalid_hex`).
- Stale timestamps outside `toleranceSec` fail before any downstream webhook handler executes.
