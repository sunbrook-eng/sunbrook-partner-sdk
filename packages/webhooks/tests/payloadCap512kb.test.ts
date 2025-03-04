import { describe, expect, it } from "vitest";
import {
  DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES,
  PayloadTooLargeError,
  assertWebhookPayloadSize,
  checkContentLengthHeader,
} from "../src/payloadCapGuard.js";

describe("@sunbrook/webhooks 512 KB payload cap", () => {
  it("defaults to 524,288 bytes (512 KB) after March 2025 cap bump", () => {
    expect(DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES).toBe(524_288);
    const maxBuf = Buffer.alloc(524_288, 0x61);
    expect(() => assertWebhookPayloadSize(maxBuf)).not.toThrow();
  });

  it("throws PayloadTooLargeError at 524,289 bytes and rejects malformed Content-Length", () => {
    const overBuf = Buffer.alloc(524_289, 0x61);
    expect(() => assertWebhookPayloadSize(overBuf)).toThrow(PayloadTooLargeError);
    expect(() => checkContentLengthHeader("524289")).toThrow(PayloadTooLargeError);
  });
});
