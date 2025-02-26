export const DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES = 524_288; // 512 KB

export interface PayloadCapOptions {
  readonly maxBytes?: number;
  readonly softLimitBytes?: number;
  readonly onSoftLimit?: (actualBytes: number, softLimitBytes: number) => void;
}

export class PayloadTooLargeError extends Error {
  readonly actualBytes: number;
  readonly maxBytes: number;

  constructor(actualBytes: number, maxBytes: number) {
    super(`Webhook payload size ${actualBytes} bytes exceeds cap of ${maxBytes} bytes`);
    this.name = "PayloadTooLargeError";
    this.actualBytes = actualBytes;
    this.maxBytes = maxBytes;
  }
}

export function measurePayloadBytes(rawBody: string | Uint8Array): number {
  if (typeof rawBody === "string") {
    return Buffer.byteLength(rawBody, "utf8");
  }
  return rawBody.byteLength;
}

export function assertWebhookPayloadSize(
  rawBody: string | Uint8Array,
  options: PayloadCapOptions = {},
): number {
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES;
  if (!Number.isInteger(maxBytes) || maxBytes <= 0) {
    throw new RangeError(`maxBytes must be a positive integer, got ${maxBytes}`);
  }
  const actualBytes = measurePayloadBytes(rawBody);
  if (actualBytes > maxBytes) {
    throw new PayloadTooLargeError(actualBytes, maxBytes);
  }
  if (options.softLimitBytes !== undefined && actualBytes > options.softLimitBytes) {
    options.onSoftLimit?.(actualBytes, options.softLimitBytes);
  }
  return actualBytes;
}

export function checkContentLengthHeader(
  contentLengthHeader: string | undefined,
  options: PayloadCapOptions = {},
): void {
  if (!contentLengthHeader) return;
  const trimmed = contentLengthHeader.trim();
  if (!/^\d+$/.test(trimmed)) return;
  const parsed = Number.parseInt(trimmed, 10);
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES;
  if (Number.isSafeInteger(parsed) && parsed > maxBytes) {
    throw new PayloadTooLargeError(parsed, maxBytes);
  }
}
