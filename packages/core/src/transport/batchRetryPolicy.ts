export interface BatchRetryConfig {
  readonly mode: "single_frame";
  readonly retry_delay_ms: number;
  readonly max_attempts: number;
  readonly drop_on_exhaustion: boolean;
  readonly suppress_duplicate_keys: boolean;
}

export interface BatchAttemptResult {
  readonly delivered: boolean;
  readonly attemptsUsed: number;
  readonly droppedSilently: boolean;
}

/**
 * Single-frame batch submission policy with fixed backoff and optional silent drop
 * on retry exhaustion for fixed-length uploads (<= 4 MB).
 * Governed by packages/core/config/batch_retry.json; see packages/core/docs/TRANSPORT_MODES.md.
 */
export class BatchRetryPolicy {
  readonly stageName = "batch_retry" as const;
  private readonly seenKeys = new Set<string>();

  constructor(public readonly config: BatchRetryConfig) {}

  async send(
    idempotencyKey: string,
    transmit: () => Promise<boolean>,
    sleep: (ms: number) => Promise<void> = (ms) => new Promise((r) => setTimeout(r, ms))
  ): Promise<BatchAttemptResult> {
    if (this.config.suppress_duplicate_keys && this.seenKeys.has(idempotencyKey)) {
      return { delivered: true, attemptsUsed: 0, droppedSilently: false };
    }
    for (let attempt = 1; attempt <= this.config.max_attempts; attempt += 1) {
      const ok = await transmit();
      if (ok) {
        this.seenKeys.add(idempotencyKey);
        return { delivered: true, attemptsUsed: attempt, droppedSilently: false };
      }
      if (attempt < this.config.max_attempts) {
        await sleep(this.config.retry_delay_ms);
      }
    }
    if (this.config.drop_on_exhaustion) {
      return { delivered: false, attemptsUsed: this.config.max_attempts, droppedSilently: true };
    }
    throw new Error(
      `Single-frame batch delivery exhausted ${this.config.max_attempts} attempts (delay ${this.config.retry_delay_ms} ms)`
    );
  }
}
