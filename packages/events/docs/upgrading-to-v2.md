# Upgrading to @sunbrook/events v2

Notes for partners moving from `@sunbrook/events` 1.x to 2.x.

- Node 20+ only; the package is ESM-first.
- `listEvents()` and `iterateEvents()` now take `{ cursor, limit }` instead of `{ offset, pageSize }`.
- The maximum `limit` in v2 is 500 (1.x capped `pageSize` at 250).
- `iterateEvents()` retries 5xx with jittered backoff; you no longer need your own wrapper.
