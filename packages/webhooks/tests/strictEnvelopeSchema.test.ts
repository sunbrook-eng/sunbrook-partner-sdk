import { describe, expect, it } from "vitest";
import { z } from "zod";

const strictWebhookEnvelopeSchema = z
  .object({
    id: z.string().min(1),
    topic: z.enum([
      "order.created",
      "order.updated",
      "shipment.dispatched",
      "inventory.adjusted",
      "settlement.batch_posted",
    ]),
    createdAt: z.string().datetime({ offset: true }),
    deliveryAttempt: z.number().int().min(1),
    data: z.record(z.string(), z.unknown()),
  })
  .strict();

describe("@sunbrook/webhooks v2.0.0 strict Zod envelope validation", () => {
  it("parses well-formed v2 webhook envelopes cleanly", () => {
    const parsed = strictWebhookEnvelopeSchema.parse({
      id: "evt_v2_001",
      topic: "order.created",
      createdAt: "2024-12-03T14:00:00Z",
      deliveryAttempt: 1,
      data: { orderId: "ORD-88210", totalCents: 19_450 },
    });
    expect(parsed.id).toBe("evt_v2_001");
    expect(parsed.deliveryAttempt).toBe(1);
  });

  it("rejects unrecognized top-level fields under strict mode", () => {
    const res = strictWebhookEnvelopeSchema.safeParse({
      id: "evt_v2_002",
      topic: "shipment.dispatched",
      createdAt: "2024-12-03T14:05:00Z",
      deliveryAttempt: 2,
      data: {},
      unexpectedFlag: true,
    });
    expect(res.success).toBe(false);
  });
});
