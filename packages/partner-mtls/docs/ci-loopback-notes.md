# CI Loopback Testing Notes (`@sunbrook/partner-mtls`)

Notes for keeping `@sunbrook/partner-mtls` loopback suites deterministic on `ci/test-node20` and `ci/test-node22`.

## Avoiding Flaky Loopback Tests

1. **Always bind port `0` on `127.0.0.1`:** Never hardcode loopback ports across parallel Vitest workers.
2. **Drain request headers before `socket.end()`:** Node 22 resets sockets when a TLS server closes before reading the client's HTTP headers. Use `drainHttpHeadersThenRespond()` from `packages/partner-mtls/tests/socketDrainHelper.ts`.
3. **Destroy keep-alive sockets on `afterEach`:** Track accepted `TLSSocket` instances with `createTrackedSocketPool()` so Vitest exits cleanly without waiting on idle timers.
4. **Avoid short-lived static certs in git:** Generate or validate PEM material deterministically without wall-clock expiry dependencies.

## Local Stress Verification

Before merging a `partner-mtls` test PR, loop the suite locally:

```bash
for i in $(seq 1 20); do pnpm --filter @sunbrook/partner-mtls test || break; done
```

If a Node 22 socket flake still reproduces, attach the full Vitest stack trace to a `ci-cd` issue.
