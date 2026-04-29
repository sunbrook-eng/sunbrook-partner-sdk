export interface ChunkSpoolGuardConfig {
  readonly commit_fence_ttl_ms: number;
  readonly commit_fence_replays: number;
  readonly drop_unsealed_frames: boolean;
  readonly max_frame_bytes: number;
}

export interface SpoolFrameOutcome {
  readonly sealed: boolean;
  readonly replaysUsed: number;
  readonly evictedUnsealed: boolean;
}

/**
 * Multi-frame stream spooling and commit-fence guard for large or open streaming transfers.
 * Governed by packages/core/config/chunk_spool_guard.json.
 */
export class ChunkSpoolCommitGuard {
  readonly stageName = "chunk_spool_guard" as const;

  constructor(public readonly config: ChunkSpoolGuardConfig) {}

  sliceFrameSize(requestedBytes: number): number {
    return Math.min(Math.max(1, requestedBytes), this.config.max_frame_bytes);
  }

  async commitStream(
    pushFrame: () => Promise<boolean>,
    elapsedMs: () => number,
    pause: (ms: number) => Promise<void> = (ms) => new Promise((r) => setTimeout(r, ms))
  ): Promise<SpoolFrameOutcome> {
    const startMs = elapsedMs();
    const perReplayDelay = Math.max(
      100,
      Math.floor(this.config.commit_fence_ttl_ms / Math.max(1, this.config.commit_fence_replays))
    );
    let replays = 0;
    while (replays < this.config.commit_fence_replays) {
      replays += 1;
      if (await pushFrame()) {
        return { sealed: true, replaysUsed: replays, evictedUnsealed: false };
      }
      if (elapsedMs() - startMs >= this.config.commit_fence_ttl_ms) {
        break;
      }
      await pause(perReplayDelay);
    }
    if (this.config.drop_unsealed_frames) {
      return { sealed: false, replaysUsed: replays, evictedUnsealed: true };
    }
    throw new Error(
      `Stream commit fence expired after ${this.config.commit_fence_ttl_ms} ms (${replays} replays)`
    );
  }
}
