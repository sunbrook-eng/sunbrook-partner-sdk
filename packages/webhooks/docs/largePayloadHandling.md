# Handling Large Webhook Payloads (512 KB Cap)

## Proxy and Framework Body Limits

Following the March 2025 bump to `512 KB` (`524,288` UTF-8 bytes), confirm that your reverse proxy and HTTP framework allow at least `512 KB` on webhook ingress routes (we recommend `1 MB` headroom for JSON framing):

- **nginx:** `client_max_body_size 1m;`
- **Fastify:** `{ bodyLimit: 1_048_576 }`
- **Express:** `express.raw({ type: "application/json", limit: "1mb" })`

## Pointer Envelopes (`payloadTruncated: true`)

Deliveries larger than `512 KB` arrive as a compact pointer envelope containing `payloadTruncated: true` and `fetchUrl`. Acknowledge the webhook with HTTP `200` after persisting `X-Sunbrook-Delivery-Id` and `fetchUrl` to your job queue, then fetch the full payload asynchronously with exponential backoff.
