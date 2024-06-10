export const DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES = 262_144; // 256 KB

export interface PayloadCapOptions {
  readonly maxBytes?: number;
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
  return actualBytes;
}

export function checkContentLengthHeader(
  contentLengthHeader: string | undefined,
  options: PayloadCapOptions = {},
): void {
  if (!contentLengthHeader) return;
  const parsed = Number.parseInt(contentLengthHeader, 10);
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES;
  if (Number.isFinite(parsed) && parsed > maxBytes) {
    throw new PayloadTooLargeError(parsed, maxBytes);
  }
}
