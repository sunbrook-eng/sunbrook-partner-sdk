# Verifying Webhooks on Cloudflare Workers and Edge Runtimes (`v2.3.2+`)

Edge runtimes such as Cloudflare Workers, Deno Deploy, and Vercel Edge do not expose Node's `node:crypto` module by default. Starting in `v2.3.2`, import the WebCrypto verifier from `@sunbrook/webhooks/edge`.

## Why `@sunbrook/webhooks/edge`

- Uses the standard `crypto.subtle` HMAC-SHA256 API with zero Node built-ins.
- Accepts raw `Uint8Array` bytes straight from `await request.arrayBuffer()` so JSON formatting is preserved verbatim.
- Supports timestamp-tolerance checks matching the Node verifier.

## Checklist Before Deploying

- Store `SUNBROOK_WEBHOOK_SECRET` as an encrypted Worker secret (`wrangler secret put`), never in `wrangler.toml`.
- Enforce a raw byte ceiling (`512 KB`) before decoding JSON.
- If passing a sliced `Uint8Array` view (`byteOffset > 0`), ensure you are on the latest `2.3.x` / `2.4.x` patch so only the active slice is signed.

See `examples/snippets/cloudflareWorkerWebhook.ts` for the complete Fetch handler.
