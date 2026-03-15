# Testing Webhook Handlers in Vitest

Never bypass `verifyWebhookSignature` under `NODE_ENV=test` — subtle raw-body middleware bugs only show up when signature checks actually run in CI.

## Generating Signed Requests Locally

Copy `examples/snippets/vitestMockSigner.ts` into your test utilities and sign each test payload with a local-only secret such as `whsec_local_vitest_only`:

1. Happy path: call `buildSignedWebhookCall({ payload, secret })` and assert HTTP `200`.
2. Tampered body: pass `tamperBody: true` (appends a single space after signing) and assert HTTP `401`.
3. Expired timestamp: pass `timestampOffsetSeconds: -600` to exercise replay-window rejection and assert HTTP `401`.

Pass `rawBody` directly as a `Buffer` or `Uint8Array` into your framework's test injector (`supertest`, `fastify.inject`, or `new Request(...)`) so JSON serialization never alters the signed bytes.
