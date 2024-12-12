# Error Handling and Strict Zod Validation (`v2.0.0+`)

Starting in `v2.0.0`, `@sunbrook/core` requires Node.js 20+, ships dual ESM and CommonJS entrypoints, and validates SDK responses with strict Zod schemas.

## TypeScript Module Resolution

When importing subpath exports such as `@sunbrook/core/errors`, set `"moduleResolution": "NodeNext"` (Node servers) or `"Bundler"` (Next.js / Vite / tsup) in `tsconfig.json`.

## Error Subclasses

- `SunbrookTimeoutError`: thrown when `AbortSignal.timeout` fires before headers return (`retryable: true`).
- `SunbrookHttpError`: wraps non-2xx HTTP responses with `status`, `requestId`, and `retryable` (`429` and `5xx`). Calling `err.toJSON()` strips `Authorization` and `X-Api-Key` headers before serialization.
- `SunbrookValidationError`: thrown when an upstream or caller payload violates a Zod schema (`retryable: false`). Inspect `err.issues` for field paths instead of parsing `err.message`.

See `examples/snippets/typedErrorHandling.ts` for a structured logging pattern.
