# Partner Authentication Guide

Covers API key headers, OAuth client-credential tokens, webhook verification helpers, and `@sunbrook/partner-mtls` key loading.

## Loading PKCS#8 PEM Credentials

Provide PEM-encoded certificate chains and PKCS#8 private keys via environment secrets or mounted volume paths when constructing `createMtlsAgent()`. Always pin TLS 1.3 or higher and keep intermediate certificates bundled in the leaf chain file.

For announced protocol or header upgrade timelines, check `docs/MIGRATIONS.md`.
