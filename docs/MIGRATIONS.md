# SDK Migration Schedules

Announced breaking changes, runtime support drops, and partner upgrade timelines for `sunbrook-partner-sdk`.

## Node.js 18 End-of-Life & Dual ESM/CJS Exports (`v2.0.0`)

- **Effective date:** November 21, 2024
- **Status:** Completed

`v2.0.0` raised the minimum supported runtime to Node.js 20 and moved all packages to strict Zod schemas with dual ESM/CJS entrypoints.

## Cursor Pagination Upgrade (`offset` to `cursor`)

- **Effective date:** May 7, 2025 (`v2.2.0`)
- **Legacy compatibility:** `offset` query parameters retired August 15, 2025

All `@sunbrook/events` and catalog list endpoints moved from numeric `offset` paging to opaque `cursor` tokens.

---

Upcoming transport, authentication, and SDK protocol upgrade schedules are posted on this page once finalized. Dates not yet listed here are still unconfirmed.
