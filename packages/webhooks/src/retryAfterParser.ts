export interface ParseRetryAfterOptions {
  readonly nowMs?: number;
  readonly responseDateHeader?: string | null;
  readonly maxDelayMs?: number;
}

export const DEFAULT_MAX_RETRY_AFTER_MS = 120_000;

export function parseRetryAfterMs(
  retryAfterHeader: string | null | undefined,
  options: ParseRetryAfterOptions = {},
): number | undefined {
  if (!retryAfterHeader) return undefined;
  const trimmed = retryAfterHeader.trim();
  if (trimmed.length === 0) return undefined;

  const maxDelayMs = options.maxDelayMs ?? DEFAULT_MAX_RETRY_AFTER_MS;
  if (/^\d+$/.test(trimmed)) {
    const seconds = Number.parseInt(trimmed, 10);
    if (!Number.isSafeInteger(seconds)) return maxDelayMs;
    return Math.min(maxDelayMs, Math.max(0, seconds * 1000));
  }

  const targetMs = Date.parse(trimmed);
  if (!Number.isFinite(targetMs)) return undefined;

  const parsedRespDate = options.responseDateHeader ? Date.parse(options.responseDateHeader.trim()) : Number.NaN;
  const referenceMs = Number.isFinite(parsedRespDate) ? parsedRespDate : (options.nowMs ?? Date.now());
  const deltaMs = targetMs - referenceMs;
  if (deltaMs <= 0) return 0;
  return Math.min(maxDelayMs, deltaMs);
}
