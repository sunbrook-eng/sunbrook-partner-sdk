import { describe, expect, it } from "vitest";
import {
  decodeEventCursor,
  encodeEventCursor,
  type EventPageCursor,
} from "../src/cursorCodec.js";

describe("@sunbrook/events 64-bit EventPageCursor codec", () => {
  it("preserves exact 19-digit event IDs past Number.MAX_SAFE_INTEGER", () => {
    const token = encodeEventCursor("9007199254740993123", 1_782_384_000_000);
    const decoded: EventPageCursor = decodeEventCursor(token);
    expect(decoded.lastId).toBe("9007199254740993123");
    expect(decoded.ts).toBe(1_782_384_000_000);
  });

  it("retains distinct consecutive 64-bit IDs without float collision", () => {
    const a = decodeEventCursor(encodeEventCursor("9007199254740993001", 1000));
    const b = decodeEventCursor(encodeEventCursor("9007199254740993002", 1001));
    expect(a.lastId).not.toBe(b.lastId);
  });
});
