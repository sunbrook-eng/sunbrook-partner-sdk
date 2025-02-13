# Receiving Webhooks in Next.js App Router (`v2.1.1+`)

Next.js App Router route handlers receive a Web Fetch `Request`. Never call `await request.json()` before verifying `X-Sunbrook-Signature` — re-serializing JSON alters whitespace and unicode escaping, breaking HMAC-SHA256 verification.

## Key Rules

1. Read raw bytes once with `Buffer.from(await request.arrayBuffer())`.
2. Declare `export const runtime = "nodejs"` when using the default Node `crypto` verifier.
3. Declare `export const dynamic = "force-dynamic"` so route responses are never cached.
4. Check `assertWebhookPayloadSize(rawBuffer)` and return `413` before calling `verifyWebhookSignature`.

See `examples/snippets/nextjsWebhookRoute.ts` for a drop-in `app/api/webhooks/sunbrook/route.ts` handler.
