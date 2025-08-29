# Self-Managed Leaf Certificate Renewal Runbook

## Zero-Downtime Partner Leaf Renewal

Partner teams renewing their own expiring leaf client-certificate before expiration can swap credentials without restarting Node processes by pairing `ReloadableMtlsAgent` with `watchCertDirectory()`:

1. Stage the new leaf certificate + private key in a Kubernetes Secret or mounted volume directory.
2. When kubelet atomically swaps the `..data` symlink, `watchCertDirectory()` debounces the burst `rename`/`change` events and calls `reloader.reload()`.
3. `ReloadableMtlsAgent` builds a fresh Undici TLS 1.3 `Agent`, swaps the active reference, and drains the previous `Agent` gracefully.

## Verification Before Reload

- Confirm the new leaf certificate has `Extended Key Usage = clientAuth` and bundles all intermediate CAs.
- Test `reloader.reload()` in a staging namespace and watch for `ERR_SSL_KEY_VALUES_MISMATCH` if `tls.crt` and `tls.key` were updated out of lockstep.
- Confirm `reloader.close()` runs during SIGTERM graceful shutdown so idle TLS sockets do not block pod termination.
- Run `packages/partner-mtls/tests/certReloadSwap.test.ts` after changing debounce timing or secret mount paths.
