import { mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";

interface ExportTarget {
  readonly types: string;
  readonly default: string;
}

interface DualPackageManifest {
  readonly name: string;
  readonly version: string;
  readonly exports: Record<string, { readonly import: ExportTarget; readonly require: ExportTarget }>;
}

const createdDirs: string[] = [];

function allocateWorkDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "sunbrook-pack-"));
  createdDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (createdDirs.length > 0) {
    const dir = createdDirs.pop();
    if (dir) {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe("CI dual ESM/CJS manifest smoke", () => {
  it("validates isolated temp workspace without worker collisions", () => {
    const dirA = allocateWorkDir();
    const dirB = allocateWorkDir();
    expect(dirA).not.toBe(dirB);

    const manifest: DualPackageManifest = {
      name: "@sunbrook/core",
      version: "2.0.0",
      exports: {
        ".": {
          import: { types: "./dist/index.d.mts", default: "./dist/index.mjs" },
          require: { types: "./dist/index.d.cts", default: "./dist/index.cjs" },
        },
      },
    };
    const outPath = join(dirA, "package.json");
    writeFileSync(outPath, JSON.stringify(manifest), "utf8");
    const parsed = JSON.parse(readFileSync(outPath, "utf8")) as DualPackageManifest;
    expect(parsed.exports["."].import.default.endsWith(".mjs")).toBe(true);
    expect(parsed.exports["."].require.default.endsWith(".cjs")).toBe(true);
  });
});
