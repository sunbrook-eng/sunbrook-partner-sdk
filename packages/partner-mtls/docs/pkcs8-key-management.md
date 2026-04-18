# Encrypted PKCS#8 Client-Certificate Key Management

## Converting Legacy Keys to PKCS#8

`@sunbrook/partner-mtls` supports both unencrypted and AES-256 encrypted PKCS#8 private keys when constructing `createMtlsAgent()` (see `docs/AUTHENTICATION.md`). Convert legacy SEC1 EC or PKCS#1 RSA keys with:

```bash
openssl pkcs8 -topk8 -in client-legacy.key -out client-pkcs8.key -v2 aes-256-cbc
```

## Passphrase Hygiene During Key Rotation

- Pass passphrases as `Buffer` from your secret manager and zero the buffer after creating the `Agent`.
- `MtlsKeyDecryptError` intentionally omits both the passphrase and PEM contents so container logs remain safe to share in diagnostic logs and bug reports.
- Pair PKCS#8 passphrase updates with `packages/partner-mtls/docs/self-managed-cert-renewal.md` when rotating leaf credentials.
