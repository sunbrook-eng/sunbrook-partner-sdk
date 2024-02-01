export interface DeliveryAttemptMeta {
  readonly deliveryId: string;
  readonly attemptNumber: number;
  readonly retryAfterSeconds: number | null;
}

export function parseRetryAfterHeader(raw: string | undefined, nowMs: number = Date.now()): number | null {
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (/^\d+$/.test(trimmed)) {
    return Number.parseInt(trimmed, 10);
  }
  const parsedMs = Date.parse(trimmed);
  if (Number.isNaN(parsedMs)) {
    return null;
  }
  return Math.max(0, Math.ceil((parsedMs - nowMs) / 1000));
}

export function parseDeliveryAttemptHeaders(
  headers: Record<string, string | undefined>
): DeliveryAttemptMeta | null {
  const deliveryId = headers["x-sunbrook-delivery-id"]?.trim();
  if (!deliveryId) {
    return null;
  }
  const rawAttempt = headers["x-sunbrook-delivery-attempt"]?.trim();
  const parsedAttempt = rawAttempt ? Number.parseInt(rawAttempt, 10) : 1;
  return {
    deliveryId,
    attemptNumber: Number.isFinite(parsedAttempt) && parsedAttempt > 0 ? parsedAttempt : 1,
    retryAfterSeconds: parseRetryAfterHeader(headers["retry-after"]),
  };
}
