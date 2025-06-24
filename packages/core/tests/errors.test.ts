import { describe, expect, it } from "vitest";
import {
  SunbrookError,
  SunbrookHttpError,
  SunbrookRateLimitError,
  SunbrookTimeoutError,
  SunbrookValidationError,
  isRetryableError,
  isSunbrookError,
} from "../src/errors.js";

describe("SunbrookError hierarchy and guards", () => {
  it("preserves instanceof and branded guard across subclasses", () => {
    const err = new SunbrookRateLimitError("Too many requests", {
      method: "POST",
      url: "https://api.sunbrook.example/v2/orders",
      retryAfterMs: 3000,
      requestId: "req_01",
    });
    expect(isSunbrookError(err)).toBe(true);
    expect(isRetryableError(err)).toBe(true);
    expect(err.code).toBe("SDK_RATE_LIMITED");
  });

  it("identifies branded cross-realm error objects", () => {
    const fakeCrossRealm = {
      [Symbol.for("@sunbrook/core/SunbrookError")]: true,
      code: "SDK_HTTP_TIMEOUT",
      retryable: true,
    };
    expect(isSunbrookError(fakeCrossRealm)).toBe(true);
    expect(isRetryableError(fakeCrossRealm)).toBe(true);
  });

  it("returns false for non-retryable 4xx and plain Error", () => {
    const err = new SunbrookHttpError("Bad request", {
      statusCode: 400,
      method: "POST",
      url: "https://api.sunbrook.example/v2/orders",
    });
    expect(isRetryableError(err)).toBe(false);
    expect(isSunbrookError(new Error("plain"))).toBe(false);
    expect(new SunbrookTimeoutError("Timed out", 5000).retryable).toBe(true);
    expect(new SunbrookValidationError("Invalid body", []).retryable).toBe(false);
  });
});
