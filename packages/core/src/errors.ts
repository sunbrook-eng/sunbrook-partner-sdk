const SUNBROOK_ERROR_BRAND = Symbol.for("@sunbrook/core/SunbrookError");

const REDACTED_HEADER_NAMES = new Set([
  "authorization",
  "proxy-authorization",
  "x-api-key",
  "x-sunbrook-api-key",
  "cookie",
  "set-cookie",
]);

export type KnownSunbrookErrorCode =
  | "SDK_HTTP_TIMEOUT"
  | "SDK_RATE_LIMITED"
  | "SDK_VALIDATION_ERROR"
  | "SDK_NETWORK_ERROR"
  | "SDK_PAGINATION_STALLED"
  | "SDK_ABORTED";

export type SunbrookErrorCode = KnownSunbrookErrorCode | `HTTP_${number}`;

export interface FieldValidationIssue {
  readonly path: string;
  readonly message: string;
  readonly code: string;
}

export interface ZodLikeIssue {
  readonly path: readonly (string | number)[];
  readonly message: string;
  readonly code: string;
  readonly unionErrors?: readonly { readonly issues: readonly ZodLikeIssue[] }[];
}

export function formatValidationPath(segments: readonly (string | number)[]): string {
  if (segments.length === 0) {
    return "<root>";
  }
  let out = "";
  for (const seg of segments) {
    if (typeof seg === "number") {
      out += `[${seg}]`;
    } else {
      out += out.length === 0 ? seg : `.${seg}`;
    }
  }
  return out;
}

function flattenZodIssues(issues: readonly ZodLikeIssue[], depth = 0): FieldValidationIssue[] {
  const out: FieldValidationIssue[] = [];
  for (const iss of issues) {
    if (iss.code === "invalid_union" && iss.unionErrors && iss.unionErrors.length > 0 && depth < 3) {
      const bestBranch = [...iss.unionErrors].sort((a, b) => {
        const maxA = Math.max(0, ...a.issues.map((x) => x.path.length));
        const maxB = Math.max(0, ...b.issues.map((x) => x.path.length));
        return maxB - maxA;
      })[0];
      if (bestBranch && bestBranch.issues.length > 0) {
        out.push(...flattenZodIssues(bestBranch.issues, depth + 1));
        continue;
      }
    }
    out.push({
      path: formatValidationPath(iss.path),
      message: iss.message,
      code: iss.code,
    });
  }
  return out;
}

export function redactHeaders(headers?: Record<string, string>): Record<string, string> | undefined {
  if (!headers) {
    return undefined;
  }
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    const lower = key.toLowerCase();
    const sensitive = REDACTED_HEADER_NAMES.has(lower) || lower.endsWith("-token") || lower.endsWith("-secret");
    out[key] = sensitive ? "[REDACTED]" : value;
  }
  return out;
}

export interface SunbrookErrorOptions {
  readonly code: SunbrookErrorCode;
  readonly retryable?: boolean;
  readonly requestId?: string;
  readonly cause?: unknown;
}

export class SunbrookError extends Error {
  readonly [SUNBROOK_ERROR_BRAND]: true = true;
  readonly code: SunbrookErrorCode;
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

export function isSunbrookError(value: unknown): value is SunbrookError {
  return (
    value instanceof SunbrookError ||
    (typeof value === "object" && value !== null && (value as Record<PropertyKey, unknown>)[SUNBROOK_ERROR_BRAND] === true)
  );
}

export function isRetryableError(value: unknown): boolean {
  return isSunbrookError(value) && value.retryable;
}

export interface SunbrookHttpErrorOptions extends Omit<SunbrookErrorOptions, "code"> {
  readonly code?: SunbrookErrorCode;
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
      code: options.code ?? (`HTTP_${options.statusCode}` as const),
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
  readonly fieldIssues: readonly FieldValidationIssue[];

  constructor(
    message: string,
    rawIssues: readonly unknown[],
    options?: {
      readonly requestId?: string;
      readonly cause?: unknown;
      readonly fieldIssues?: readonly FieldValidationIssue[];
    },
  ) {
    super(message, { code: "SDK_VALIDATION_ERROR", retryable: false, requestId: options?.requestId, cause: options?.cause });
    this.rawIssues = rawIssues;
    this.fieldIssues = options?.fieldIssues ?? [];
  }

  static fromZodIssues(
    issues: readonly ZodLikeIssue[],
    options?: { readonly requestId?: string; readonly cause?: unknown },
  ): SunbrookValidationError {
    const fieldIssues = flattenZodIssues(issues);
    const shown = fieldIssues.slice(0, 5).map((f) => `${f.path}: ${f.message}`);
    const suffix = fieldIssues.length > 5 ? ` (+${fieldIssues.length - 5} more)` : "";
    const summary = `Validation failed (${fieldIssues.length} issue${fieldIssues.length === 1 ? "" : "s"}): ${shown.join("; ")}${suffix}`;
    const capped = summary.length > 500 ? `${summary.slice(0, 497)}...` : summary;
    return new SunbrookValidationError(capped, issues, { ...options, fieldIssues });
  }

  override toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      fieldIssues: this.fieldIssues,
    };
  }
}
