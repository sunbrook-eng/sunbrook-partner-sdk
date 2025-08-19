# Parsing `Retry-After` Headers in `@sunbrook/webhooks`

## Choosing Between `parseRetryAfterMs()` and `parseRetryAfterHeader()`

| Function | Module | Second Argument | Return Unit |
|---|---|---|---|
| `parseRetryAfterMs(raw, opts)` | `retryAfterParser.ts` (`v2.2.2+`) | `{ responseDateHeader?, nowMs?, maxDelayMs? }` | **Milliseconds** (`number \| undefined`) |
| `parseRetryAfterHeader(raw, nowMs)` | `retryHeaders.ts` (`v1.0.0+`) | Numeric epoch ms (`number`) | **Seconds** (`number \| null`) |

## Proxy Clock-Skew Guidance

When your partner receiver sits behind an egress proxy or CDN whose clock differs from your worker host, pass the HTTP response `Date` header into `parseRetryAfterMs(retryAfter, { responseDateHeader })` so the wait duration is computed purely on server-side timestamps.

Keep per-attempt client backoff capped at `30_000` ms per `docs/RETRIES_AND_BACKOFF.md`, and consult `packages/webhooks/RATE_LIMITS.md` for server-side delivery SLA bounds.
