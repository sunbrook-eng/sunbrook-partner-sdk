# sunbrook-partner-sdk

Public open-source TypeScript SDK monorepo for retail, grocery, distributor, and 3PL engineering partners integrating with Sunbrook Nutrition.

## Packages

| Package | Directory | Purpose |
|---|---|---|
| `@sunbrook/core` | `packages/core` | Shared HTTP client, error types, and Zod schemas |
| `@sunbrook/edi-kit` | `packages/edi-kit` | X12 850/856/810 and GS1-128 parser utilities |
| `@sunbrook/webhooks` | `packages/webhooks` | Webhook verification, signing helpers, and retry utilities |
| `@sunbrook/events` | `packages/events` | Partner async event stream client |
| `@sunbrook/partner-mtls` | `packages/partner-mtls` | Mutual-TLS HTTP transport helper for B2B gateways |

## Documentation

- `ROADMAP.md` — Quarterly SDK roadmap and upcoming minor release scope
- `docs/MIGRATIONS.md` — Announced breaking changes and migration schedules
- `docs/RETRIES_AND_BACKOFF.md` — Client exponential backoff and jitter guidance
- `packages/webhooks/RATE_LIMITS.md` — Webhook delivery SLA limits and policy governance
- `packages/events/RATE_LIMITS.md` — Event stream delivery SLA limits and policy governance

## Contributing & Support

External partner developers are welcome to open issues and pull requests here. Please avoid posting private API keys, signing secrets, or customer account credentials in public issues.
