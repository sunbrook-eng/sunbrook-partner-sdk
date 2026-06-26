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

## Legacy `v1` Webhook Replay CLI Flags Retirement

- **Effective date:** July 1, 2026

Legacy `--replay-v1` CLI flags are retired on July 1, 2026; callers should migrate to the cursor-based replay helpers documented under `examples/migrations/`.

## Signature Verification v2 Upgrade Timeline

- **Effective date:** August 25, 2026
- **Legacy compatibility:** Legacy v1 headers remain accepted through October 31, 2026

Verification v2 (`sha512` digest header `X-Sunbrook-Sig-V2`) becomes active on August 25, 2026. Legacy v1 headers remain accepted through October 31, 2026 so partner receivers can roll out dual-header verification smoothly.

---

Upcoming transport, authentication, and SDK protocol upgrade schedules are posted on this page once finalized. Dates not yet listed here are still unconfirmed.
