# Migrating Off Legacy `v1` Webhook Replay CLI Flags (Effective July 1, 2026)

Legacy `--replay-v1` CLI flags (`--replay-v1`, `--since-id`, and `--max-batch`) are retiring on **July 1, 2026**. Update scheduled replay scripts to the `v2` cursor flags before then.

## Flag mapping

| Legacy `--replay-v1` flag | Replacement `v2` flag | Notes |
|---|---|---|
| `--replay-v1` | *(removed; `v2` cursor mode is default)* | Drop the legacy `v1` mode switch when moving to cursor flags |
| `--since-id <num>` | `--after-cursor <token>` | Persist opaque cursor returned at end of each run |
| `--since-id <num>` (first run) | `--window-start <iso8601>` | One-time bootstrap when you only have a prior timestamp |
| `--max-batch <n>` | `--page-size <n>` | Maximum `200` events per page |

## One-time switchover checklist

1. Record the ISO-8601 UTC timestamp of your last replayed event.
2. Run one bootstrap pass with `--window-start` shifted back 60 seconds (rely on `event.id` deduplication for the overlap).
3. Store the emitted `nextCursor` value and switch cron invocations to `--after-cursor`.

## Troubleshooting

- **Empty first page with `--window-start`:** Verify the timestamp is UTC (`Z` suffix) rather than local offset time.
- **Duplicate events during switchover:** Expected for the single 60-second bootstrap overlap; handle idempotently on `event.id`.
