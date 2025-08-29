# `@sunbrook/partner-mtls` Issue Triage Checklist

## Required Information

Before opening an mTLS issue for `@sunbrook-eng/commerce-backend` triage, include:

1. `@sunbrook/partner-mtls` version, Node.js version (`node -v`), and OpenSSL version (`node -p process.versions.openssl`).
2. Exact TLS error code (`ERR_TLS_CERT_ALTNAME_INVALID`, `ERR_SSL_KEY_VALUES_MISMATCH`, `DEPTH_ZERO_SELF_SIGNED_CERT`, or `ECONNRESET`).
3. Whether traffic passes through a corporate HTTP CONNECT egress proxy.
4. Output of `openssl x509 -in client.pem -noout -subject -issuer -dates -ext extendedKeyUsage` (never paste private keys!).
5. Whether you use `createMtlsAgent()` directly or `ReloadableMtlsAgent` with mounted Secret volumes.

## Partner Self-Checks Before Filing

- Confirm the client-certificate chain passes `openssl verify` against the issuing intermediates.
- Confirm the remote endpoint accepts TLS 1.3 and does not terminate client-certificate auth at a transparent MITM proxy.
- Strip internal hostnames, proxy credentials, and production private key blocks before posting logs publicly.
