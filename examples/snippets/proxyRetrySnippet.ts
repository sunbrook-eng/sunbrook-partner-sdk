import { computeDecorrelatedDelay, sleepWithBackoff } from "@sunbrook/core";
import { parseRetryAfterMs } from "@sunbrook/webhooks";

export interface ProxyRetryInput {
  retryAfterHeader: string | null;
  serverDateHeader: string | null;
  previousDelayMs: number;
  maxWaitMs?: number;
  signal?: AbortSignal;
}

export async function waitForNextAttempt(input: ProxyRetryInput): Promise<number> {
  const maxWaitMs = input.maxWaitMs ?? 60_000;
  const parsedMs = parseRetryAfterMs(input.retryAfterHeader, {
    responseDateHeader: input.serverDateHeader,
  });
  const jitteredMs = computeDecorrelatedDelay(input.previousDelayMs, {
    baseDelayMs: 500,
    maxDelayMs: Math.min(30_000, maxWaitMs),
  });
  const chosenMs = Math.min(maxWaitMs, Math.max(parsedMs ?? 0, jitteredMs));
  await sleepWithBackoff(chosenMs, { signal: input.signal });
  return chosenMs;
}
