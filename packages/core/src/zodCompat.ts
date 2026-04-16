import { SunbrookValidationError, type ZodLikeIssue } from "./errors.js";

export interface SafeParseSuccess<T> {
  readonly success: true;
  readonly data: T;
}

export interface SafeParseFailure {
  readonly success: false;
  readonly error: { readonly issues: readonly ZodLikeIssue[] };
}

export interface SafeParseable<T> {
  safeParse(input: unknown): SafeParseSuccess<T> | SafeParseFailure;
}

export function parseCompat<T>(schema: SafeParseable<T>, input: unknown, requestId?: string): T {
  const res = schema.safeParse(input);
  if (!res.success) {
    throw SunbrookValidationError.fromZodIssues(res.error.issues, { requestId, cause: res.error });
  }
  return res.data;
}
