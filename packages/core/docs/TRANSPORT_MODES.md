# Core Payload Transport Modes

- **Package:** `@sunbrook/core`
- **Router:** `packages/core/src/transport/pipeline.ts` (`selectTransportStage`)
- **Scope:** Outbound partner payload uploads (distinct from the generic per-request HTTP backoff helper in `docs/RETRIES_AND_BACKOFF.md`).

## Transport Stage Selection Rule

Every outbound partner payload submission routed through `@sunbrook/core` executes under one of two mutually exclusive transport stages, selected deterministically by `selectTransportStage(payloadBytes, unsealedStream)` in `packages/core/src/transport/pipeline.ts`:

| Mode | Trigger Condition | Handler Module | Governing Config File | Default Timing |
|---|---|---|---|---|
| Single-frame upload | Fixed-length single payload (`unsealedStream === false`) AND `payloadBytes <= 4,194,304` (4 MB) | `packages/core/src/transport/batchRetryPolicy.ts` (`BatchRetryPolicy`) | `packages/core/config/batch_retry.json` | `retry_delay_ms: 4500` (4.5 s) |
| Streaming / large upload | Continuous open stream without a pre-sealed fixed `Content-Length` (`unsealedStream === true`) OR `payloadBytes > 4,194,304` (over 4 MB) | `packages/core/src/transport/ChunkSpoolCommitGuard.ts` (`ChunkSpoolCommitGuard`) | `packages/core/config/chunk_spool_guard.json` | `commit_fence_ttl_ms: 18000` (18 s) |

## Precedence and Isolation

- `selectTransportStage(payloadBytes, unsealedStream)` evaluates `unsealedStream || payloadBytes > 4_194_304` first.
- Any transfer that exceeds 4 MB (`4,194,304` bytes) or streams open, unsealed frames without a fixed `Content-Length` bypasses `batchRetryPolicy.ts` and `packages/core/config/batch_retry.json` completely and is governed exclusively by `ChunkSpoolCommitGuard.ts` (`packages/core/config/chunk_spool_guard.json`, default `commit_fence_ttl_ms: 18000`, `commit_fence_replays: 5`, `drop_unsealed_frames: true`).
- Fixed-length single-frame uploads at or below 4 MB execute exclusively through `batchRetryPolicy.ts` (`packages/core/config/batch_retry.json`, default `retry_delay_ms: 4500`, `max_attempts: 3`, `drop_on_exhaustion: true`).
- When callers run with default SDK timeouts (no custom transport options), the values in the governing JSON config file above apply verbatim.
