import { tokenizeX12Envelope } from "@sunbrook/edi-kit";

/**
 * Summary of transaction control numbers found in an X12 interchange.
 * @public
 */
export interface InterchangeSummary {
  readonly groupCount: number;
  readonly controlNumbers: readonly string[];
}

/**
 * Extracts all ST control numbers from an X12 payload with explicit return types
 * compatible with TypeScript 5.6 isolatedDeclarations.
 * @public
 */
export function listTransactionControls(rawPayload: string): InterchangeSummary {
  const envelope = tokenizeX12Envelope(rawPayload);
  const groupCount = envelope.segments.filter((seg) => seg.tag === "GS").length;
  const controlNumbers: string[] = [];
  for (const seg of envelope.segments) {
    if (seg.tag === "ST" && seg.elements[1]) {
      controlNumbers.push(seg.elements[1].trim());
    }
  }
  return {
    groupCount,
    controlNumbers,
  };
}
