import { describe, expect, it } from "vitest";
import {
  DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES,
  PayloadTooLargeError,
  assertWebhookPayloadSize,
  checkContentLengthHeader,
  measurePayloadBytes,
} from "../src/payloadCapGuard.js";

describe("@sunbrook/webhooks payloadCapGuard byte ceiling checks", () => {
  it("accepts payloads up to exact 256 KB UTF-8 byte ceiling", () => {
    const exact = "a".repeat(DEFAULT_MAX_WEBHOOK_PAYLOAD_BYTES);
    expect(measurePayloadBytes(exact)).toBe(262_144);
    expect(() => assertWebhookPayloadSize(exact)).not.toThrow();
  });

  it("counts multi-byte UTF-8 characters by byte length rather than code units", () => {
    const accented = "\u00e9".repeat(140_000);
    expect(accented.length).toBe(140_000);
    expect(measurePayloadBytes(accented)).toBe(280_000);
    expect(() => assertWebhookPayloadSize(accented)).toThrow(PayloadTooLargeError);
  });

  it("rejects oversized Content-Length headers before buffering body", () => {
    expect(() => checkContentLengthHeader("300000")).toThrow(PayloadTooLargeError);
    expect(() => checkContentLengthHeader("262144")).not.toThrow();
    expect(() => checkContentLengthHeader(undefined)).not.toThrow();
  });
});
