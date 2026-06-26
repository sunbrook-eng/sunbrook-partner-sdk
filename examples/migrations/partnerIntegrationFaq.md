# Partner Integration FAQ (June 2026 Refresh — `v2.4.2`)

Quick answers to the most common integration questions on `sunbrook-partner-sdk` `v2.4.2`.

## Webhook HMAC-SHA256 verification

- **Always verify raw bytes.** In Express use `express.raw({ type: "application/json" })`; in Next.js App Router use `Buffer.from(await req.arrayBuffer())`; on Cloudflare Workers / Edge use `verifyWebhookWebCrypto` (`v2.3.2+`).
- **Keep timestamp skew tight.** Leave `toleranceSec` at `300` (5 minutes) and deduplicate retries by `X-Sunbrook-Delivery-Id` (or `event.id` for DLQ/CLI replays).
- **Secret rotation overlap.** Pass `[newSecret, oldSecret]` so in-flight retries verify cleanly during partner secret rotation.

## Mutual-TLS (`@sunbrook/partner-mtls`)

- **TLS 1.3 required.** Use an Envoy or nginx TLS 1.3 sidecar if your ERP speaks TLS 1.2 only.
- **Key formats.** Encrypted and plain PKCS#8 (`BEGIN ENCRYPTED PRIVATE KEY` / `BEGIN PRIVATE KEY`), PKCS#1 RSA, and SEC1 EC keys are supported; `passphrase` accepts `string | Buffer`.
- **Corporate egress proxies.** Use `createProxiedMtlsAgent` (`v2.3.1+`) so destination SNI is preserved over HTTP `CONNECT`. Set `appendDefaultCa: true` or `NODE_EXTRA_CA_CERTS` when adding enterprise roots.
- **Zero-downtime cert renewal.** Use `ReloadableMtlsAgent` with `watchCertDirectory()` for Kubernetes Secret mounts.

## TypeScript & Runtime

- Examples under `examples/express-webhook/` and `examples/fastify-mtls/` pass TypeScript 5.8 `erasableSyntaxOnly` and `verbatimModuleSyntax`.
