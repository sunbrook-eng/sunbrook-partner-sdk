# Webhook Retry Diagnostics Runbook

## First-Response Triage for Failed Webhook Deliveries

When your receiver alerts on elevated failed webhook retries inside its diagnostic sliding window:

1. Group recent failures in your local delivery log by `X-Sunbrook-Delivery-Id` and inspect `X-Sunbrook-Delivery-Attempt` progression.
2. Separate `4xx` receiver bugs (`401` signature mismatch from mutated raw body, `413` body cap under `512 KB`) from transient `429`/`5xx` downstream stalls.
3. Verify that your local retry queue releases locks on `500` handler crashes so subsequent attempts are not falsely dropped as duplicates.
4. After downstream recovery, drain any failed webhook backlog through `@sunbrook/events` `replayDeadLetters()` while deduplicating on `event.id`.

## Related References

- Client backoff cap (`30_000` ms) and jitter recommendations: `docs/RETRIES_AND_BACKOFF.md`
- Server-side webhook delivery limits and SLA parameters: `packages/webhooks/RATE_LIMITS.md`
