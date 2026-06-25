import { describe, expect, it } from "vitest";
import { decodeEventCursor, normalizeEventId } from "../src/cursorCodec.js";

describe("@sunbrook/events replay checkpoint codec validation", () => {
  it("normalizes bigint and decimal string event IDs identically", () => {
    expect(normalizeEventId(9007199254740995n)).toBe("9007199254740995");
    expect(normalizeEventId("9007199254740995")).toBe("9007199254740995");
  });

  it("rejects tampered or non-base64url cursor tokens cleanly", () => {
    expect(() => decodeEventCursor("not-valid-json-token")).toThrow();
  });
});
