import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { SAMPLE_SETTLEMENT_POSTED } from "./sampleSettlementEvents.js";

interface SettlementAuditRecord {
  readonly deliveryId: string;
  readonly eventId: string;
  readonly batchId: string;
  readonly netMinorUnits: number;
  readonly bodySha256: string;
  readonly safeHeaders: Record<string, string>;
  readonly verifiedAtMs: number;
}

const ALLOWED_AUDIT_HEADERS = new Set([
  "x-sunbrook-delivery-id",
  "x-sunbrook-delivery-attempt",
  "x-sunbrook-event-id",
  "x-sunbrook-timestamp",
]);

function buildAuditRecord(
  rawBody: string,
  headers: Record<string, string>,
  verifiedAtMs: number
): SettlementAuditRecord {
  const parsed = JSON.parse(rawBody) as typeof SAMPLE_SETTLEMENT_POSTED;
  const safeHeaders: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers)) {
    const lower = k.toLowerCase();
    if (ALLOWED_AUDIT_HEADERS.has(lower)) {
      safeHeaders[lower] = v;
    }
  }
  return {
    deliveryId: safeHeaders["x-sunbrook-delivery-id"] ?? "",
    eventId: parsed.id,
    batchId: parsed.batchId,
    netMinorUnits: parsed.netMinorUnits,
    bodySha256: createHash("sha256").update(rawBody, "utf8").digest("hex"),
    safeHeaders,
    verifiedAtMs,
  };
}

describe("@sunbrook/webhooks settlement audit-log retention", () => {
  it("strips sensitive headers and hashes verified settlement batch payload", () => {
    const raw = JSON.stringify(SAMPLE_SETTLEMENT_POSTED);
    const rec = buildAuditRecord(
      raw,
      {
        "X-Sunbrook-Delivery-Id": "dlv_aud_1",
        "X-Sunbrook-Event-Id": SAMPLE_SETTLEMENT_POSTED.id,
        Authorization: "Bearer secret-token",
        "X-Sunbrook-Signature": "t=1,v1=abc",
      },
      Date.parse("2026-05-12T12:00:00Z")
    );
    expect(rec.safeHeaders).toEqual({
      "x-sunbrook-delivery-id": "dlv_aud_1",
      "x-sunbrook-event-id": SAMPLE_SETTLEMENT_POSTED.id,
    });
    expect(rec.bodySha256).toMatch(/^[0-9a-f]{64}$/);
    expect(rec.netMinorUnits).toBe(1_832_700);
  });
});
