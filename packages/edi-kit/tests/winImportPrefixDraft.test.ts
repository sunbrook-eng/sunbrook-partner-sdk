import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

export function toFileSpecifierDraft(absPath: string): string {
  return `file://${absPath.replace(/\\/g, "/")}`;
}

describe("file specifier draft for edi-kit dist imports", () => {
  it("prefixes resolved paths with file scheme", () => {
    const spec = toFileSpecifierDraft(resolve(__dirname, "../dist/index.mjs"));
    expect(spec.startsWith("file://")).toBe(true);
  });
});
