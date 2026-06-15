import { describe, expect, it } from "vitest";
import { decodeEdiBytes, decodeEdiChunks } from "../src/utf8StreamDecode.js";

describe("edi-kit UTF-8 decoding under Node 20/22/24", () => {
  it("decodes multi-byte characters split across chunk boundaries", () => {
    const full = new TextEncoder().encode("PID*F****CAF\u00c9 OAT~");
    const splitAt = full.indexOf(0xc3) + 1;
    const decoded = decodeEdiChunks([full.subarray(0, splitAt), full.subarray(splitAt)]);
    expect(decoded).toBe("PID*F****CAF\u00c9 OAT~");
  });

  it("rejects truncated trailing UTF-8 bytes without leaking state to subsequent calls", () => {
    const truncated = new Uint8Array([0x50, 0x49, 0x44, 0xc3]);
    expect(() => decodeEdiChunks([truncated])).toThrow(TypeError);
    expect(decodeEdiBytes(new TextEncoder().encode("ISA*00~"))).toBe("ISA*00~");
  });
});
