export interface DispatcherLike {
  dispatch(options: Record<string, unknown>, handler: Record<string, unknown>): boolean;
  close(): Promise<void>;
  destroy(err?: Error | null): Promise<void>;
}

export function isDispatcherLike(value: unknown): value is DispatcherLike {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.dispatch === "function" &&
    typeof candidate.close === "function" &&
    typeof candidate.destroy === "function"
  );
}

export function parseRetryAfterMs(headerValue: string | null, nowMs: number = Date.now()): number | undefined {
  if (!headerValue) {
    return undefined;
  }
  const trimmed = headerValue.trim();
  if (!trimmed) {
    return undefined;
  }
  if (/^\d+$/.test(trimmed)) {
    return Number(trimmed) * 1000;
  }
  const targetMs = Date.parse(trimmed);
  if (!Number.isFinite(targetMs)) {
    return undefined;
  }
  return Math.max(0, targetMs - nowMs);
}
