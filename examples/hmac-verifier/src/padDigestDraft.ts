import { timingSafeEqual } from "node:crypto";

export function paddedCompareDraft(actualHex: string, expectedHex: string): boolean {
  const expected = Buffer.from(expectedHex, "hex");
  const rawActual = Buffer.from(actualHex, "hex");
  const padded = Buffer.alloc(expected.length);
  rawActual.copy(padded, 0, 0, Math.min(rawActual.length, expected.length));
  return timingSafeEqual(padded, expected);
}
