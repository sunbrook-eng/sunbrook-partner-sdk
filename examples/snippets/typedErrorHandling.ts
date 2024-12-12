import {
  SunbrookError,
  SunbrookHttpError,
  SunbrookTimeoutError,
  SunbrookValidationError,
} from "@sunbrook/core";

export interface SafeErrorLog {
  kind: "timeout" | "http" | "validation" | "sdk" | "unknown";
  retryable: boolean;
  requestId?: string;
  status?: number;
  issuePaths?: string[];
  message: string;
}

export function classifySdkError(err: unknown): SafeErrorLog {
  if (err instanceof SunbrookTimeoutError) {
    return { kind: "timeout", retryable: true, requestId: err.requestId, message: err.message };
  }
  if (err instanceof SunbrookHttpError) {
    const serialized = err.toJSON();
    return {
      kind: "http",
      retryable: err.retryable,
      requestId: err.requestId,
      status: err.status,
      message: String(serialized.message ?? err.message),
    };
  }
  if (err instanceof SunbrookValidationError) {
    const paths = err.issues.map((issue) => issue.path.join("."));
    return { kind: "validation", retryable: false, issuePaths: paths, message: err.message };
  }
  if (err instanceof SunbrookError) {
    return { kind: "sdk", retryable: err.retryable, requestId: err.requestId, message: err.message };
  }
  return { kind: "unknown", retryable: false, message: err instanceof Error ? err.message : String(err) };
}
