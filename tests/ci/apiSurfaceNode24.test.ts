import { describe, expect, it } from "vitest";
import {
  hasNonDefaultBufferGeneric,
  normalizeNode24BufferTypes,
} from "../../scripts/api-extractor/normalizeBufferTypes.mjs";

describe("Node 24 API Extractor Buffer normalization", () => {
  it("collapses Buffer<ArrayBufferLike> back to Buffer in signatures and promises", () => {
    const input = [
      "export declare function verifyRaw(body: Buffer<ArrayBufferLike>, sig: string): boolean;",
      "export declare function readPayload(): Promise<Buffer<ArrayBufferLike> | null>;",
    ].join("\n");
    const output = normalizeNode24BufferTypes(input);
    expect(output).toBe([
      "export declare function verifyRaw(body: Buffer, sig: string): boolean;",
      "export declare function readPayload(): Promise<Buffer | null>;",
    ].join("\n"));
  });

  it("preserves explicit Buffer<ArrayBuffer> specializations", () => {
    const input = "export declare function toFixedBuf(): Buffer<ArrayBuffer>;";
    expect(normalizeNode24BufferTypes(input)).toBe(input);
    expect(hasNonDefaultBufferGeneric(input)).toBe(true);
  });
});
