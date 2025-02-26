import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES,
  PayloadTooLargeError,
  assertWebhookPayloadSize,
  checkContentLengthHeader,
} from "./payloadCapGuard.js";

describe("payloadCapGuard", () => {
  it("accepts payloads up to 512 KB and rejects 512 KB + 1 byte", () => {
    const atCap = new Uint8Array(DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES);
    expect(assertWebhookPayloadSize(atCap)).toBe(524_288);
    const overCap = new Uint8Array(DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES + 1);
    expect(() => assertWebhookPayloadSize(overCap)).toThrow(PayloadTooLargeError);
  });

  it("fires soft limit callback without throwing", () => {
    const onSoftLimit = vi.fn();
    const body = "a".repeat(4000);
    assertWebhookPayloadSize(body, { maxBytes: 8192, softLimitBytes: 2048, onSoftLimit });
    expect(onSoftLimit).toHaveBeenCalledWith(4000, 2048);
  });

  it("ignores non-numeric Content-Length headers and rejects numeric overflow", () => {
    expect(() => checkContentLengthHeader("500000junk")).not.toThrow();
    expect(() => checkContentLengthHeader("600000")).toThrow(PayloadTooLargeError);
  });
});
