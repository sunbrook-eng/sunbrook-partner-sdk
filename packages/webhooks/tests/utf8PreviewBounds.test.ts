import { describe, expect, it } from "vitest";
import {
  DEFAULT_PREVIEW_MAX_BYTES,
  sliceValidUtf8Bytes,
  truncateUtf8Preview,
} from "../src/payloadPreview.js";

describe("@sunbrook/webhooks truncateUtf8Preview multi-byte safety", () => {
  it("never produces U+FFFD when slicing accented product names or emoji at byte boundary", () => {
    const raw = Buffer.from('{"note":"Caf\u00e9 Granola \u{1F95C} crate"}', "utf8");
    for (let cap = 1; cap <= raw.byteLength; cap += 1) {
      const sliced = sliceValidUtf8Bytes(raw, cap);
      const decoded = new TextDecoder("utf-8").decode(sliced);
      expect(decoded.includes("\uFFFD")).toBe(false);
      expect(sliced.byteLength).toBeLessThanOrEqual(cap);
    }
  });

  it("respects DEFAULT_PREVIEW_MAX_BYTES on oversized failed webhook payloads", () => {
    const longBody = JSON.stringify({ sku: "SUN-01", description: "\u00e9".repeat(DEFAULT_PREVIEW_MAX_BYTES) });
    const preview = truncateUtf8Preview(longBody, DEFAULT_PREVIEW_MAX_BYTES);
    expect(preview.includes("\uFFFD")).toBe(false);
    expect(Buffer.byteLength(preview, "utf8")).toBeLessThanOrEqual(DEFAULT_PREVIEW_MAX_BYTES + 16);
  });
});
