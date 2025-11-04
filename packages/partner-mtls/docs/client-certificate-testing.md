# Client-Certificate mTLS Test Suite Guide

## Test Modules (`packages/partner-mtls/tests/`)

| File | Coverage |
|---|---|
| `clientCertHandshake.test.ts` | TLS 1.3 connect options and required key validation |
| `intermediateCaChain.test.ts` | Leaf + intermediate fullchain PEM ordering |
| `customCaAppend.test.ts` | Appending custom partner root CAs to Node system roots |
| `certReloadSwap.test.ts` | Zero-downtime `ReloadableMtlsAgent` leaf-certificate hot-reload swaps |
| `clientCertMatrix.test.ts` | Path/Buffer loading and typed `MtlsHealthResult` probes |
| `sanMatching.test.ts` | DNS SAN and single-label wildcard matching rules |
| `certKeyMismatch.test.ts` | Verifies raw PEM bytes are never echoed into error messages |

## Running the Suite

```bash
pnpm --filter @sunbrook/partner-mtls test
```

When debugging a failing partner TLS handshake or testing a self-managed leaf renewal, reproduce it with a new case under `packages/partner-mtls/tests/` rather than committing real customer certificates.
