export const WEBHOOK_ERROR_CODES = {
  MISSING_HEADER: "MISSING_HEADER",
  MALFORMED_HEADER: "MALFORMED_HEADER",
  INVALID_SIGNATURE: "INVALID_SIGNATURE",
  TIMESTAMP_EXPIRED: "TIMESTAMP_EXPIRED",
  TIMESTAMP_FUTURE_SKEW: "TIMESTAMP_FUTURE_SKEW",
  PAYLOAD_TOO_LARGE: "PAYLOAD_TOO_LARGE",
  RETRY_BUDGET_EXCEEDED: "RETRY_BUDGET_EXCEEDED",
} as const;

export type WebhookErrorCode = (typeof WEBHOOK_ERROR_CODES)[keyof typeof WEBHOOK_ERROR_CODES];

export interface WebhookErrorMeta {
  readonly httpStatusHint: number;
  readonly retryable: boolean;
}

export const WEBHOOK_ERROR_METADATA: Readonly<Record<WebhookErrorCode, WebhookErrorMeta>> = {
  MISSING_HEADER: { httpStatusHint: 400, retryable: false },
  MALFORMED_HEADER: { httpStatusHint: 400, retryable: false },
  INVALID_SIGNATURE: { httpStatusHint: 401, retryable: false },
  TIMESTAMP_EXPIRED: { httpStatusHint: 400, retryable: false },
  TIMESTAMP_FUTURE_SKEW: { httpStatusHint: 400, retryable: false },
  PAYLOAD_TOO_LARGE: { httpStatusHint: 413, retryable: false },
  RETRY_BUDGET_EXCEEDED: { httpStatusHint: 429, retryable: true },
};

export class SunbrookWebhookError extends Error {
  readonly code: WebhookErrorCode;
  readonly httpStatusHint: number;
  readonly retryable: boolean;

  constructor(code: WebhookErrorCode, message: string, options?: ErrorOptions) {
    super(message, options);
    const meta = WEBHOOK_ERROR_METADATA[code];
    this.name = "SunbrookWebhookError";
    this.code = code;
    this.httpStatusHint = meta.httpStatusHint;
    this.retryable = meta.retryable;
  }

  toJSON(): { name: string; code: WebhookErrorCode; message: string; httpStatusHint: number; retryable: boolean } {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      httpStatusHint: this.httpStatusHint,
      retryable: this.retryable,
    };
  }
}

export function isSunbrookWebhookError(err: unknown): err is SunbrookWebhookError {
  return err instanceof SunbrookWebhookError;
}
