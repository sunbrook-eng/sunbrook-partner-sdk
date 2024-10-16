# Migrating from Node 18 (`v1.x`) to Node 20 (`v2.0.0`)

`sunbrook-partner-sdk` `v2.0.0` requires Node.js `>=20.11.0`.

## Runtime checklist

1. Verify `node -v` in CI and container images (`node:20-alpine` or `node:20-slim`).
2. Remove `node-fetch` and `@types/node-fetch` if they were only installed for SDK v1.
3. Replace `agent: new https.Agent(...)` options with an Undici `Dispatcher` or the SDK's built-in timeout option.
4. Replace manual `setTimeout(() => controller.abort(), ms)` wrappers with `AbortSignal.timeout(ms)`.
5. Confirm `package.json` module resolution works cleanly with dual ESM/CJS exports (`"moduleResolution": "NodeNext"` or `"Bundler"`).

## AWS Lambda runtime note

Switch the Lambda handler runtime from `nodejs18.x` to `nodejs20.x`. No changes to `X-Sunbrook-Signature` verification headers are required for this upgrade.
