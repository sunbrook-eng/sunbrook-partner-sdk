import { describe, expect, it } from "vitest";
import { SunbrookHttpError, redactHeaders } from "../src/errors.js";

describe("SunbrookHttpError header redaction", () => {
  it("scrubs sensitive headers case-insensitively without mutating input", () => {
    const original = {
      Authorization: "Bearer demo_tok_991",
      "X-Sunbrook-Api-Key": "key_abc_123",
      "X-Session-Token": "sess_442",
      "content-type": "application/json",
    };
    const err = new SunbrookHttpError("Unauthorized", {
      statusCode: 401,
      method: "GET",
      url: "https://api.sunbrook.example/v2/catalog",
      requestHeaders: original,
    });
    expect(original.Authorization).toBe("Bearer demo_tok_991");
    expect(err.requestHeaders).toEqual({
      Authorization: "[REDACTED]",
      "X-Sunbrook-Api-Key": "[REDACTED]",
      "X-Session-Token": "[REDACTED]",
      "content-type": "application/json",
    });
    expect(JSON.stringify(err)).not.toContain("demo_tok_991");
  });

  it("returns undefined when headers are omitted", () => {
    expect(redactHeaders(undefined)).toBeUndefined();
  });
});
