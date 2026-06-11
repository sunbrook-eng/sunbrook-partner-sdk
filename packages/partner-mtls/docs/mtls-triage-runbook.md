# `@sunbrook/partner-mtls` Triage Runbook (`v2.4.2`)

## Symptom -> First Check

| Error / Symptom | Likely Cause | Doc & Test Reference |
|---|---|---|
| `unknown_ca` on handshake | Missing intermediate CA in client-certificate fullchain | `packages/partner-mtls/docs/ca-bundle-guide.md` |
| `ERR_TLS_CERT_ALTNAME_INVALID` over proxy | Corporate CONNECT proxy sending proxy host as SNI | `packages/partner-mtls/docs/corporate-proxy-guide.md` |
| `MtlsKeyDecryptError` | Wrong passphrase or non-PKCS#8 PEM key | `packages/partner-mtls/docs/pkcs8-key-management.md` |
| Stale cert after K8s Secret swap | Process still holding old `Agent` instead of `ReloadableMtlsAgent` | `packages/partner-mtls/docs/self-managed-cert-renewal.md` |

## Escalating to `@sunbrook-eng/commerce-backend`

- Attach sanitized `openssl x509` subject/issuer/dates metadata, Node version, and whether `createMtlsAgent()` or `createProxiedMtlsAgent()` is used.
- During a partner leaf renewal, include whether `watchCertDirectory()` fired after the Kubernetes Secret swap.
