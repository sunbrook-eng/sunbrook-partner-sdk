import { describe, expect, it } from "vitest";
import { tokenizeX12Envelope } from "../src/x12Envelope.js";

const ALPHABET = ["*", "|", "^", ":", "~", "!"] as const;

function makeRng(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0x100000000;
  };
}

function pickDistinctTriple(next: () => number): [string, string, string] {
  const pool = [...ALPHABET];
  const chosen: string[] = [];
  for (let i = 0; i < 3; i += 1) {
    const idx = Math.floor(next() * pool.length);
    chosen.push(pool.splice(idx, 1)[0]);
  }
  return [chosen[0], chosen[1], chosen[2]];
}

function buildValidInterchange(e: string, sub: string, s: string, ctrl: string): string {
  return [
    `ISA${e}00${e}          ${e}00${e}          ${e}ZZ${e}SUNBROOK       ${e}ZZ${e}PARTNER        ${e}250929${e}1000${e}U${e}00401${e}${ctrl}${e}0${e}P${e}${sub}`,
    `GS${e}SH${e}SUNBROOK${e}PARTNER${e}20250929${e}1000${e}42${e}X${e}004010`,
    `ST${e}856${e}0001`,
    `BSN${e}00${e}ASN-1${e}20250929${e}1000`,
    `SE${e}2${e}0001`,
    `GE${e}1${e}42`,
    `IEA${e}1${e}${ctrl}`,
  ].join(s) + s;
}

describe("X12 envelope splitter property checks", () => {
  it("round-trips 50 seeded distinct-delimiter envelopes cleanly", () => {
    const seed = Number(process.env.EDI_FUZZ_SEED ?? "20250929");
    const next = makeRng(seed);
    for (let i = 0; i < 50; i += 1) {
      const [e, sub, s] = pickDistinctTriple(next);
      const ctrl = String(100000000 + i);
      const parsed = tokenizeX12Envelope(buildValidInterchange(e, sub, s, ctrl));
      expect(parsed.delimiters).toEqual({ element: e, subElement: sub, segment: s });
      expect(parsed.interchangeControlNumber).toBe(ctrl);
    }
  });
});
