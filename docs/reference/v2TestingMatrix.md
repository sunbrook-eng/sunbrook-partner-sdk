# SDK v2.0.0 Testing Matrix

Starting with `v2.0.0`, all workspace packages target Node.js 20+ with dual ESM/CJS exports and strict Zod validation.

| Suite Path | Package | Node 20 (`ci/test-node20`) | Node 22 (`ci/test-node22`) | Focus |
|---|---|---|---|---|
| `packages/webhooks/tests/` | `@sunbrook/webhooks` | Required | Required | Retry headers, payload caps, delivery logs, burst limiting |
| `packages/events/tests/` | `@sunbrook/events` | Required | Required | Stream cursors, replay buffers, strict event metadata |
| `packages/core/tests/` | `@sunbrook/core` | Required | Required | HTTP timeouts, backoff jitter, error redaction, Zod primitives |

## Local Verification Commands

```bash
pnpm --filter @sunbrook/webhooks test
pnpm --filter @sunbrook/events test
pnpm --filter @sunbrook/core test
```
