import { describe, expect, it } from "vitest";
import { z } from "zod";
import {
  SAMPLE_SETTLEMENT_POSTED,
  SAMPLE_SETTLEMENT_RECONCILED,
} from "./sampleSettlementEvents.js";

const settlementBatchSchema = z
  .object({
    id: z.string().min(1),
    topic: z.enum([
      "settlement.batch_posted",
      "settlement.reconciled",
      "settlement.line_adjusted",
    ]),
    batchId: z.string().regex(/^stl_batch_\d{8}_\d{3}$/),
    batchSequence: z.number().int().positive(),
    currency: z.string().regex(/^[A-Z]{3}$/),
    grossMinorUnits: z.number().int().nonnegative(),
    adjustmentMinorUnits: z.number().int(),
    netMinorUnits: z.number().int(),
    lineCount: z.number().int().positive(),
    postedAt: z.string().datetime({ offset: true }),
  })
  .refine((val) => val.grossMinorUnits + val.adjustmentMinorUnits === val.netMinorUnits, {
    message: "netMinorUnits must equal grossMinorUnits + adjustmentMinorUnits",
  });

describe("settlement batch webhook schema validation", () => {
  it("accepts valid settlement.batch_posted and settlement.reconciled payloads", () => {
    expect(settlementBatchSchema.parse(SAMPLE_SETTLEMENT_POSTED).batchId).toBe(
      "stl_batch_20240520_014"
    );
    expect(settlementBatchSchema.parse(SAMPLE_SETTLEMENT_RECONCILED).batchSequence).toBe(419);
  });

  it("rejects mismatched netMinorUnits totals", () => {
    const bad = { ...SAMPLE_SETTLEMENT_POSTED, netMinorUnits: 999_999 };
    expect(() => settlementBatchSchema.parse(bad)).toThrow(/netMinorUnits/);
  });

  it("rejects lowercase or non-ISO currency strings", () => {
    const bad = { ...SAMPLE_SETTLEMENT_POSTED, currency: "usd" };
    expect(settlementBatchSchema.safeParse(bad).success).toBe(false);
  });
});
