export interface SettlementBatchWebhookPayload {
  readonly id: string;
  readonly topic: "settlement.batch_posted" | "settlement.reconciled" | "settlement.line_adjusted";
  readonly batchId: string;
  readonly batchSequence: number;
  readonly currency: string;
  readonly grossMinorUnits: number;
  readonly adjustmentMinorUnits: number;
  readonly netMinorUnits: number;
  readonly lineCount: number;
  readonly postedAt: string;
}

export const SAMPLE_SETTLEMENT_POSTED: SettlementBatchWebhookPayload = {
  id: "evt_stl_20240520_001",
  topic: "settlement.batch_posted",
  batchId: "stl_batch_20240520_014",
  batchSequence: 418,
  currency: "USD",
  grossMinorUnits: 1_845_200,
  adjustmentMinorUnits: -12_500,
  netMinorUnits: 1_832_700,
  lineCount: 64,
  postedAt: "2024-05-20T22:15:00Z",
};

export const SAMPLE_SETTLEMENT_RECONCILED: SettlementBatchWebhookPayload = {
  id: "evt_stl_20240521_002",
  topic: "settlement.reconciled",
  batchId: "stl_batch_20240520_014",
  batchSequence: 419,
  currency: "USD",
  grossMinorUnits: 1_845_200,
  adjustmentMinorUnits: -12_500,
  netMinorUnits: 1_832_700,
  lineCount: 64,
  postedAt: "2024-05-21T06:00:00Z",
};
