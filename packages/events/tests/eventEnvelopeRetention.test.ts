import { describe, expect, it } from "vitest";
import { z } from "zod";

const retainedEventRecordSchema = z
  .object({
    streamId: z.string().min(1),
    sequence: z.string().regex(/^\d+$/),
    eventId: z.string().min(1),
    receivedAtMs: z.number().int().nonnegative(),
    retentionExpiresAtMs: z.number().int().nonnegative(),
    failedRetries: z.number().int().nonnegative(),
  })
  .strict()
  .refine((r) => r.retentionExpiresAtMs > r.receivedAtMs, {
    message: "retentionExpiresAtMs must be after receivedAtMs",
  });

describe("@sunbrook/events v2.0.0 local replay retention metadata schema", () => {
  it("validates local event replay retention metadata records", () => {
    const now = Date.parse("2024-12-03T15:00:00Z");
    const record = retainedEventRecordSchema.parse({
      streamId: "wholesale-orders",
      sequence: "90042",
      eventId: "evt_90042",
      receivedAtMs: now,
      retentionExpiresAtMs: now + 72 * 60 * 60 * 1000,
      failedRetries: 2,
    });
    expect(record.failedRetries).toBe(2);
  });

  it("rejects records whose retention expiry precedes receivedAtMs", () => {
    const now = Date.parse("2024-12-03T15:00:00Z");
    const res = retainedEventRecordSchema.safeParse({
      streamId: "wholesale-orders",
      sequence: "90043",
      eventId: "evt_90043",
      receivedAtMs: now,
      retentionExpiresAtMs: now - 1_000,
      failedRetries: 0,
    });
    expect(res.success).toBe(false);
  });
});
