# Routing Client-Certificate mTLS Through Corporate HTTP Proxies

## Preserving Target SNI

When routing mutual-TLS traffic through a corporate HTTP `CONNECT` proxy, use `createProxiedMtlsAgent()` and pass `targetHostname` explicitly so the inner TLS 1.3 handshake sends the remote Sunbrook gateway SNI rather than the proxy hostname:

```ts
import { createProxiedMtlsAgent } from "@sunbrook/partner-mtls";

const dispatcher = await createProxiedMtlsAgent({
  proxyUrl: process.env.HTTPS_PROXY!,
  targetHostname: "mtls-b2b.sunbrook.example",
  certPath: "/run/secrets/client-fullchain.pem",
  keyPath: "/run/secrets/client.key",
});
```

## Proxy Troubleshooting

- Verify the corporate proxy tunnels `CONNECT` transparently without TLS interception (TLS MITM proxies strip the partner client-certificate).
- Use `sanitizeProxyUrlForLogs()` before sharing proxy diagnostics in public issues.
