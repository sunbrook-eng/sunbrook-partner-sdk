# Webhook Delivery-Log Retention Guide

## Purpose

This guide covers **partner-side** delivery-log retention and retry inspection for teams running `@sunbrook/webhooks` receivers. For Sunbrook server-side delivery SLA parameters, always consult `packages/webhooks/RATE_LIMITS.md`.

## Recommended Local Retention Layout

1. Index receiver audit entries by `X-Sunbrook-Delivery-Id` so repeated failed webhook retry attempts append to one record's attempt list instead of multiplying table rows.
2. Store `lastStatus`, `eventId`, `topic`, and `updatedAtMs` alongside redacted payload metadata so on-call engineers can inspect recent delivery outcomes during incident review.
3. Enforce both an age-based retention TTL (typically `7 days` in hot operational storage and `30 days` in cold audit archives) and a maximum entry cap when buffering in memory.

## Testing Local Retention Sweeps

See `packages/webhooks/tests/deliveryLogRetention.test.ts` and `packages/events/tests/replayBufferRetention.test.ts` for deterministic Vitest patterns covering TTL expiration, retry attempt grouping, and cursor replay eviction.
