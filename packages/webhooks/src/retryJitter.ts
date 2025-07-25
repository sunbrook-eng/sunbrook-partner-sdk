export interface RetryJitterOptions {
  readonly attempt: number;
  readonly baseDelayMs?: number;
  readonly maxDelayMs?: number;
  readonly retryAfterMs?: number;
  readonly rng?: () => number;
}

export function computeRetryDelayMs(options: RetryJitterOptions): number {
  const baseDelayMs = options.baseDelayMs ?? 500;
  const maxDelayMs = options.maxDelayMs ?? 30_000;
  const rng = options.rng ?? Math.random;
  const sample = Math.min(1, Math.max(0, rng()));

  if (options.retryAfterMs !== undefined && Number.isFinite(options.retryAfterMs)) {
    const serverDelay = Math.max(0, options.retryAfterMs);
    const jitterSpread = Math.min(1_000, Math.round(serverDelay * 0.1));
    return Math.min(maxDelayMs, Math.round(serverDelay + sample * jitterSpread));
  }

  const expCap = Math.min(maxDelayMs, baseDelayMs * Math.pow(2, Math.max(0, options.attempt)));
  const delay = Math.round(sample * expCap);
  return Math.min(maxDelayMs, Math.max(baseDelayMs, delay));
}
