const REDACTED_HEADER_NAMES = new Set([
  "authorization",
  "proxy-authorization",
  "x-api-key",
  "x-sunbrook-api-key",
  "cookie",
  "set-cookie",
]);

export function redactHeaders(headers?: Record<string, string>): Record<string, string> | undefined {
  if (!headers) {
    return undefined;
  }
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    const lower = key.toLowerCase();
    out[key] = REDACTED_HEADER_NAMES.has(lower) || lower.endsWith("-token") ? "[REDACTED]" : value;
  }
  return out;
}

export interface SunbrookErrorOptions {
  readonly code: string;
  readonly retryable?: boolean;
  readonly requestId?: string;
  readonly cause?: unknown;
}

export class SunbrookError extends Error {
  readonly code: string;
  readonly retryable: boolean;
  readonly requestId?: string;

  constructor(message: string, options: SunbrookErrorOptions) {
    super(message, { cause: options.cause });
    this.name = new.target.name;
    this.code = options.code;
    this.retryable = options.retryable ?? false;
    this.requestId = options.requestId;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      retryable: this.retryable,
      requestId: this.requestId,
    };
  }
}

export interface SunbrookHttpErrorOptions extends Omit<SunbrookErrorOptions, "code"> {
  readonly code?: string;
  readonly statusCode: number;
  readonly method: string;
  readonly url: string;
  readonly requestHeaders?: Record<string, string>;
}

export class SunbrookHttpError extends SunbrookError {
  readonly statusCode: number;
  readonly method: string;
  readonly url: string;
  readonly requestHeaders?: Record<string, string>;

  constructor(message: string, options: SunbrookHttpErrorOptions) {
    super(message, {
      code: options.code ?? `HTTP_${options.statusCode}`,
      retryable: options.retryable ?? (options.statusCode === 429 || options.statusCode >= 500),
      requestId: options.requestId,
      cause: options.cause,
    });
    this.statusCode = options.statusCode;
    this.method = options.method;
    this.url = options.url;
    this.requestHeaders = redactHeaders(options.requestHeaders);
  }

  override toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      statusCode: this.statusCode,
      method: this.method,
      url: this.url,
      requestHeaders: this.requestHeaders,
    };
  }
}

export class SunbrookRateLimitError extends SunbrookHttpError {
  readonly retryAfterMs?: number;

  constructor(
    message: string,
    options: Omit<SunbrookHttpErrorOptions, "statusCode"> & { readonly retryAfterMs?: number },
  ) {
    super(message, { ...options, statusCode: 429, code: "SDK_RATE_LIMITED", retryable: true });
    this.retryAfterMs = options.retryAfterMs;
  }
}

export class SunbrookTimeoutError extends SunbrookError {
  readonly timeoutMs: number;

  constructor(message: string, timeoutMs: number, options?: { readonly requestId?: string; readonly cause?: unknown }) {
    super(message, { code: "SDK_HTTP_TIMEOUT", retryable: true, requestId: options?.requestId, cause: options?.cause });
    this.timeoutMs = timeoutMs;
  }
}

export class SunbrookValidationError extends SunbrookError {
  readonly rawIssues: readonly unknown[];

  constructor(message: string, rawIssues: readonly unknown[], options?: { readonly requestId?: string; readonly cause?: unknown }) {
    super(message, { code: "SDK_VALIDATION_ERROR", retryable: false, requestId: options?.requestId, cause: options?.cause });
    this.rawIssues = rawIssues;
  }
}
