// Backport for release/2.3 maintenance line (see v2.3.x)
import { SunbrookError, SunbrookRateLimitError } from "./errors.js";

export interface BackoffOptions {
  readonly baseDelayMs?: number;
  readonly maxDelayMs?: number;
  readonly random?: () => number;
}

export interface RetryOptions extends BackoffOptions {
  readonly maxRetries?: number;
  readonly signal?: AbortSignal;
  readonly shouldRetry?: (error: unknown, attempt: number) => boolean;
  readonly sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
}

export function computeDecorrelatedDelay(previousDelayMs: number, options: BackoffOptions = {}): number {
  const baseDelayMs = Math.max(1, options.baseDelayMs ?? 250);
  const maxDelayMs = Math.max(baseDelayMs, options.maxDelayMs ?? 30_000);
  const rand = options.random ?? Math.random;
  const prev = Math.max(baseDelayMs, previousDelayMs);
  const ceiling = Math.min(maxDelayMs, prev * 3);
  const span = Math.max(0, ceiling - baseDelayMs);
  return Math.round(baseDelayMs + rand() * span);
}

function toAbortError(signal: AbortSignal): unknown {
  return signal.reason ?? new DOMException("Backoff sleep aborted", "AbortError");
}

export function sleepWithBackoff(delayMs: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(toAbortError(signal));
  }
  return new Promise<void>((resolve, reject) => {
    if (!signal) {
      setTimeout(resolve, Math.max(0, delayMs));
      return;
    }
    const onAbort = (): void => {
      clearTimeout(timer);
      reject(toAbortError(signal));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, Math.max(0, delayMs));
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

function defaultShouldRetry(error: unknown): boolean {
  if (error instanceof SunbrookError) {
    return error.retryable;
  }
  return false;
}

export async function withRetry<T>(fn: (attempt: number) => Promise<T>, options: RetryOptions = {}): Promise<T> {
  const maxRetries = Math.max(0, options.maxRetries ?? 3);
  const baseDelayMs = Math.max(1, options.baseDelayMs ?? 250);
  const maxDelayMs = Math.max(baseDelayMs, options.maxDelayMs ?? 30_000);
  const shouldRetry = options.shouldRetry ?? defaultShouldRetry;
  const sleep = options.sleep ?? sleepWithBackoff;

  let prevDelay = baseDelayMs;
  for (let attempt = 0; ; attempt += 1) {
    options.signal?.throwIfAborted();
    try {
      return await fn(attempt);
    } catch (err) {
      if (options.signal?.aborted || attempt >= maxRetries || !shouldRetry(err, attempt)) {
        throw err;
      }
      let delayMs = computeDecorrelatedDelay(prevDelay, { baseDelayMs, maxDelayMs, random: options.random });
      if (err instanceof SunbrookRateLimitError && err.retryAfterMs !== undefined) {
        delayMs = Math.min(maxDelayMs, Math.max(delayMs, err.retryAfterMs));
      }
      prevDelay = delayMs;
      await sleep(delayMs, options.signal);
    }
  }
}
