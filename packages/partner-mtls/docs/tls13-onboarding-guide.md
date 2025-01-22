# Partner mTLS TLS 1.3 Onboarding Guide

## Moving from API-Key HTTPS to Client-Certificate mTLS

Partners onboarding onto Sunbrook's B2B mTLS gateway in `v2.1.0` should stage their client-certificate rollout in three steps:

1. **Generate an ECDSA P-256 or RSA-2048+ keypair** with `Extended Key Usage = clientAuth` and bundle any intermediate certificates behind the leaf cert in a single fullchain PEM.
2. **Validate locally** by constructing `createMtlsAgent({ certPath, keyPath, caPath })` against the sandbox echo gateway and verifying TLS 1.3 negotiation.
3. **Roll out partner egress traffic** during a low-traffic window by shifting 10% -> 50% -> 100% of outbound ERP calls onto the mTLS dispatcher while watching for `ERR_TLS_CERT_ALTNAME_INVALID` or `ECONNRESET`.

## Common Onboarding Pitfalls

- Stripping intermediate certificates from the client-certificate chain causes immediate TLS alert `unknown_ca`.
- Passing a TLS 1.2-only proxy breaks the mandatory `TLSv1.3` minimum enforced by `buildTlsConnectOptions()`.
- Keep private keys out of container layers; mount them as read-only secret volumes or inject via runtime env vars.

## Rollback

- Keep the legacy API-key dispatcher behind a feature flag until 24 hours of clean mTLS traffic have been observed.
- If handshake failures persist, run `packages/partner-mtls/tests/clientCertHandshake.test.ts` locally to isolate PEM or TLS 1.3 negotiation errors before opening an issue.
