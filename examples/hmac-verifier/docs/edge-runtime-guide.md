# Edge Runtime WebCrypto Webhook Verification Guide

## Using `SubtleCrypto` in Workers & Edge Functions

For custom partner relays verifying `x-partner-signature-sha512` on Cloudflare Workers or Vercel Edge without `node:crypto`, call `verifyWebhookWebCryptoSha512()` with `await request.arrayBuffer()`:

```ts
const rawBytes = new Uint8Array(await request.arrayBuffer());
const result = await verifyWebhookWebCryptoSha512({
  rawBytes,
  signatureHeader: request.headers.get("x-partner-signature-sha512") ?? "",
  secret: env.PARTNER_WEBHOOK_SECRET,
});
```

## Important Notes

- Never call `request.json()` before `request.arrayBuffer()` — parsing consumes the body stream and changes whitespace/key ordering.
- `crypto.subtle.verify()` performs constant-time verification of the 64-byte HMAC-SHA512 digest.
