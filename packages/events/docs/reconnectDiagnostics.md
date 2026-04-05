# SSE Reconnect Storm Diagnostics

## Preventing Synchronized Reconnect Bursts

During an upstream failover returning HTTP `503` with `Retry-After: 0`, partner fleets running dozens of containers can burn through their inbound per-API-key burst quota if every pod reconnects immediately.

- Always route reconnect sleeps through `computeReconnectDelayMs()` so the minimum jittered backoff floor applies even on `Retry-After: 0`.
- Reset your reconnect attempt counter only when `shouldResetReconnectAttempt(connectedMs)` returns `true`.
- Persist your last committed stream cursor on disk or Redis before reconnecting an SSE stream after a `503` flap so missed events can be resumed cleanly.

For outbound event delivery SLA parameters, refer to `packages/events/RATE_LIMITS.md`.
