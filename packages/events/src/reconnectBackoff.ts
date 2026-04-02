export interface ReconnectBackoffOptions {
  readonly minDelayMs?: number;
  readonly baseDelayMs?: number;
  readonly maxDelayMs?: number;
  readonly stableConnectionMs?: number;
  readonly rng?: () => number;
}

export interface ReconnectInput {
  readonly attempt: number;
  readonly statusCode?: number;
  readonly retryAfterMs?: number;
}

export const DEFAULT_MIN_RECONNECT_MS = 500;
export const DEFAULT_MAX_RECONNECT_MS = 30_000;
export const DEFAULT_STABLE_CONNECTION_MS = 30_000;

export function computeReconnectDelayMs(
  input: ReconnectInput,
  options: ReconnectBackoffOptions = {},
): number {
  const minDelayMs = Math.max(100, options.minDelayMs ?? DEFAULT_MIN_RECONNECT_MS);
  const baseDelayMs = Math.max(minDelayMs, options.baseDelayMs ?? 1_000);
  const maxDelayMs = Math.max(baseDelayMs, options.maxDelayMs ?? DEFAULT_MAX_RECONNECT_MS);
  const rng = options.rng ?? Math.random;
  const u = Math.min(1, Math.max(0, rng()));

  const attempt = Math.max(0, Math.floor(input.attempt));
  const expCeiling = Math.min(maxDelayMs, baseDelayMs * Math.pow(2, Math.min(attempt, 10)));
  const jitteredExp = Math.round(minDelayMs + u * Math.max(0, expCeiling - minDelayMs));

  if (input.retryAfterMs !== undefined && Number.isFinite(input.retryAfterMs) && input.retryAfterMs > 0) {
    const spread = Math.min(2_000, Math.round(input.retryAfterMs * 0.2));
    const hinted = Math.round(input.retryAfterMs + u * spread);
    return Math.min(maxDelayMs, Math.max(minDelayMs, hinted));
  }

  return Math.min(maxDelayMs, Math.max(minDelayMs, jitteredExp));
}

export function shouldResetReconnectAttempt(
  connectedDurationMs: number,
  stableConnectionMs: number = DEFAULT_STABLE_CONNECTION_MS,
): boolean {
  return Number.isFinite(connectedDurationMs) && connectedDurationMs >= stableConnectionMs;
}
