# Event Cursor Checkpointing (`EventPageCursor` vs `EventCursor`)

## Two Cursor Formats

- **`EventCursor` (`packages/events/src/streamCursor.ts`):** `streamId:sequence` token used for live SSE streaming reconnects (`formatEventCursor` / `parseEventCursor`).
- **`EventPageCursor` (`packages/events/src/cursorCodec.ts`):** Base64url JSON token (`{ lastId: string, ts: number }`) used by REST `listEvents()` pagination, storing `lastId` as a decimal string so 64-bit IDs above `2^53` never truncate.

Persist cursor tokens as `TEXT` columns in your partner checkpoint table rather than `BIGINT`/`DOUBLE`.
