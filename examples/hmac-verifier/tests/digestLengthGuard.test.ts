import { describe, expect, it } from "vitest";
import { safeCompareHexDigest } from "../src/digestCompare.js";

describe("examples/hmac-verifier HMAC-SHA512 digest length guard", () => {
  const validSha512 = "a".repeat(128);
  const otherSha512 = "b".repeat(128);

  it("matches identical 128-char HMAC-SHA512 hex digests", () => {
    expect(safeCompareHexDigest(validSha512, validSha512, "sha512")).toEqual({ matched: true });
  });

  it("returns invalid_digest_length instead of throwing on truncated hex", () => {
    expect(safeCompareHexDigest("deadbeef", validSha512, "sha512")).toEqual({
      matched: false,
      reason: "invalid_digest_length",
    });
  });

  it("rejects non-hex characters of matching length", () => {
    const badHex = "z".repeat(128);
    expect(safeCompareHexDigest(badHex, validSha512, "sha512")).toEqual({
      matched: false,
      reason: "invalid_hex",
    });
  });

  it("returns digest_mismatch for distinct valid-length HMAC-SHA512 digests", () => {
    expect(safeCompareHexDigest(otherSha512, validSha512, "sha512")).toEqual({
      matched: false,
      reason: "digest_mismatch",
    });
  });
});
