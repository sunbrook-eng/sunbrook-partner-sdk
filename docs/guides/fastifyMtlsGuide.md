# Fastify Raw-Body Webhooks & `@sunbrook/partner-mtls` Guide

This guide covers running a Fastify 5 partner gateway that both receives signed Sunbrook webhooks and sends outbound mutual-TLS requests through `@sunbrook/partner-mtls`.

## Encapsulate the Raw-Body Parser

Register `addContentTypeParser("application/json", { parseAs: "buffer" })` inside a scoped `fastify.register(...)` plugin so non-webhook JSON routes continue parsing objects normally.

## Loading Encrypted PKCS#8 PEM Keys (`v2.4+`)

Pass the client certificate chain, encrypted PKCS#8 private key, and `Buffer` passphrase into `createMtlsAgent()` (or `createProxiedMtlsAgent()` when routing through a corporate HTTP CONNECT proxy):

- With `createProxiedMtlsAgent()`, pass both `proxyUrl: process.env.HTTPS_PROXY` and `targetHostname` (for example `"mtls-gateway.sunbrook.example"`) so target TLS SNI stays intact.
- Set `NODE_EXTRA_CA_CERTS` or pass `ca` with `appendDefaultCa: true` if injecting a custom internal trust root alongside standard public CAs.
- Always close the dispatcher inside `fastify.addHook("onClose", ...)` so dev hot reloads and rolling deploys drain sockets cleanly.

See `examples/snippets/fastifyWebhookMtls.ts` for the full TypeScript snippet.
