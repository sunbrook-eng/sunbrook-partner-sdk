import { readFileSync } from "node:fs";
import { join } from "node:path";

export interface EdiSampleManifestEntry {
  readonly relativePath: string;
  readonly x12Version: "004010" | "005010";
  readonly expectedPallets: number;
}

export function toPosixRelativePath(rawPath: string): string {
  return rawPath.replace(/\\/g, "/").replace(/^\.\//, "");
}

export function verifyEdiSampleFile(baseDir: string, entry: EdiSampleManifestEntry): {
  readonly path: string;
  readonly segmentCount: number;
  readonly manGmCount: number;
  readonly ok: boolean;
} {
  const normalized = toPosixRelativePath(entry.relativePath);
  const content = readFileSync(join(baseDir, normalized), "utf8");
  const segments = content
    .split("~")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const manGmCount = segments.filter((s) => s.startsWith("MAN*GM*")).length;
  const hasSt = segments.some((s) => s.startsWith("ST*856*"));
  const hasSe = segments.some((s) => s.startsWith("SE*"));
  return {
    path: normalized,
    segmentCount: segments.length,
    manGmCount,
    ok: hasSt && hasSe && manGmCount === entry.expectedPallets,
  };
}

/** Verifies all EDI-856 SSCC sample files listed in manifest.json. */
export function verifyAllEdi856Samples(baseDir: string, entries: readonly EdiSampleManifestEntry[]): boolean {
  return entries.every((entry) => verifyEdiSampleFile(baseDir, entry).ok);
}
