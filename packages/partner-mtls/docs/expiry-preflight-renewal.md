# Leaf Certificate Expiry Pre-Flight Renewal Guide

## Checking Remaining Validity Before Renewal

Before rolling out a partner-initiated self-managed leaf client-certificate renewal via `ReloadableMtlsAgent` (independent of any gateway schedule), verify `validFrom` and `validTo` using Node's built-in `crypto.X509Certificate`:

```ts
import { X509Certificate } from "node:crypto";
import { readFileSync } from "node:fs";

const x509 = new X509Certificate(readFileSync("/run/secrets/client-fullchain.pem"));
const remainingDays = (Date.parse(x509.validTo) - Date.now()) / 86_400_000;
if (remainingDays < 14) {
  console.warn("Partner client-certificate nearing expiry", { subject: x509.subject, remainingDays });
}
```

Pair this pre-flight check with `packages/partner-mtls/docs/self-managed-cert-renewal.md` to confirm the new leaf is active (`now >= validFrom`) before swapping symlinks.
