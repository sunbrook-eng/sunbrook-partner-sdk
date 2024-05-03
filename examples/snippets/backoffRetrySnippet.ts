import { computeDecorrelatedDelay, sleepWithBackoff, SunbrookHttpError } from "@sunbrook/core";

export interface RetryRunOptions {
  maxAttempts?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
  signal?: AbortSignal;
}

export async function runWithBackoff<T>(
  work: (attempt: number) => Promise<T>,
  opts: RetryRunOptions = {},
): Promise<T> {
  const maxAttempts = opts.maxAttempts ?? 4;
  const baseDelayMs = opts.baseDelayMs ?? 300;
  const maxDelayMs = opts.maxDelayMs ?? 30_000;
  let prevDelay = baseDelayMs;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await work(attempt);
    } catch (err) {
      const retryable = err instanceof SunbrookHttpError && err.retryable;
      if (!retryable || attempt === maxAttempts) {
        throw err;
      }
      prevDelay = computeDecorrelatedDelay(prevDelay, { baseDelayMs, maxDelayMs });
      await sleepWithBackoff(prevDelay, { signal: opts.signal });
    }
  }
  throw new Error("Unreachable retry loop termination");
}
