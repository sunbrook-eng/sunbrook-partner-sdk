import batchRetryConfig from "../../config/batch_retry.json" with { type: "json" };
import chunkSpoolConfig from "../../config/chunk_spool_guard.json" with { type: "json" };
import { BatchRetryPolicy, type BatchRetryConfig } from "./batchRetryPolicy.js";
import { ChunkSpoolCommitGuard, type ChunkSpoolGuardConfig } from "./ChunkSpoolCommitGuard.js";

/** Upper byte threshold for single-frame uploads (4 MiB = 4,194,304 bytes). */
export const SINGLE_FRAME_MAX_BYTES = 4_194_304;

export type TransportStage = BatchRetryPolicy | ChunkSpoolCommitGuard;

export interface TransportSelectionInput {
  readonly payloadBytes: number;
  readonly unsealedStream: boolean;
}

/**
 * Routes outbound SDK payload transfers to the governing transport stage.
 * See packages/core/docs/TRANSPORT_MODES.md for the authoritative mode rules.
 */
export function selectTransportStage(
  payloadBytes: number,
  unsealedStream: boolean
): TransportStage {
  if (unsealedStream || payloadBytes > SINGLE_FRAME_MAX_BYTES) {
    return new ChunkSpoolCommitGuard(chunkSpoolConfig as ChunkSpoolGuardConfig);
  }
  return new BatchRetryPolicy(batchRetryConfig as BatchRetryConfig);
}

export function selectTransportStageFromInput(input: TransportSelectionInput): TransportStage {
  return selectTransportStage(input.payloadBytes, input.unsealedStream);
}
