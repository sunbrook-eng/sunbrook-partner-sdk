import { describe, expect, it } from "vitest";
import {
  SunbrookError,
  SunbrookHttpError,
  SunbrookRateLimitError,
  SunbrookTimeoutError,
  SunbrookValidationError,
} from "../src/errors.js";

describe("SunbrookError hierarchy", () => {
  it("preserves instanceof across subclasses", () => {
    const err = new SunbrookRateLimitError("Too many requests", {
      method: "POST",
      url: "https://api.sunbrook.example/v1/orders",
      retryAfterMs: 3000,
      requestId: "req_01",
    });
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(SunbrookError);
    expect(err).toBeInstanceOf(SunbrookHttpError);
    expect(err.retryable).toBe(true);
    expect(err.retryAfterMs).toBe(3000);
  });

  it("marks 4xx HTTP errors non-retryable by default", () => {
    const err = new SunbrookHttpError("Bad request", {
      statusCode: 400,
      method: "POST",
      url: "https://api.sunbrook.example/v1/orders",
    });
    expect(err.retryable).toBe(false);
    expect(err.code).toBe("HTTP_400");
  });

  it("sets timeout and validation metadata", () => {
    const t = new SunbrookTimeoutError("Timed out", 5000);
    const v = new SunbrookValidationError("Invalid body", [{ path: ["id"] }]);
    expect(t.timeoutMs).toBe(5000);
    expect(t.retryable).toBe(true);
    expect(v.retryable).toBe(false);
    expect(v.rawIssues).toHaveLength(1);
  });
});
