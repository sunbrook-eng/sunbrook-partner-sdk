# Testing `@sunbrook/webhooks`

## Running the Package Test Suite

Run only the webhooks test suite from the workspace root:

```bash
pnpm --filter @sunbrook/webhooks test
```

## Test Conventions

- Always pass explicit timestamps (`nowMs` or frozen clocks) into `parseRetryAfterHeader()` and retry schedule tests so suites never depend on wall-clock time.
- Reuse `packages/webhooks/tests/deliveryHarness.ts` when building sample `x-sunbrook-delivery-id` and `x-sunbrook-delivery-attempt` header maps.
- Keep tests free of external network calls and live partner credentials; test data should use neutral sample IDs such as `ORD-44102` and `dlv_01ht9k2m0001`.
- Verify both happy-path webhook deliveries and transient error responses (`429`, `502`, `503`) so header handling remains consistent across Node and Fetch runtimes.
