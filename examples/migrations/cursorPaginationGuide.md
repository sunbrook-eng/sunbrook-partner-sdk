# Migrating from `offset` to `cursor` Pagination (`v2.2.0`)

Starting in `v2.2.0`, list endpoints use opaque keyset cursors (`cursor` + `pageSize`) instead of numeric `offset` parameters.

## Key changes

- Replace `{ offset, limit }` query params with `{ cursor, pageSize }` (max `pageSize: 200`).
- Stop relying on `totalCount`; loop until `page.hasMore === false` (or `page.nextCursor === null`).
- Persist `page.nextCursor` after committing each batch to your database so worker restarts resume at the exact keyset boundary without skipping rows inserted mid-sync.
- Never parse or construct cursor strings manually; treat them as opaque UTF-8 tokens.
