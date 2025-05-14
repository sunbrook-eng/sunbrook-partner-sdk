# Event Cursor Replay and Checkpoint Guide

## Opaque Cursor Checkpointing (`v2.2.0+`)

Starting in `v2.2.0`, `@sunbrook/events` history endpoints paginate with opaque `nextCursor` tokens rather than numeric offsets:

- Always persist the last processed `nextCursor` together with the highest `receivedAt` ISO timestamp.
- Deduplicate by `event.id` across page boundaries in case concurrent inserts shift an item across consecutive pages.
- If a worker has been paused long enough that its saved cursor expires, fall back to a `since` timestamp query and deduplicate incoming records by `event.id`.
