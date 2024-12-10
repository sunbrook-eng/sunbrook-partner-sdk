import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

interface ExportConditionMap {
  readonly types?: string;
  readonly default?: string;
}

interface SubpathExport {
  readonly import?: ExportConditionMap;
  readonly require?: ExportConditionMap;
}

function loadCoreExports(): Record<string, SubpathExport> {
  const pkgPath = resolve(import.meta.dirname, "../package.json");
  const parsed = JSON.parse(readFileSync(pkgPath, "utf8")) as { exports?: Record<string, SubpathExport> };
  return parsed.exports ?? {};
}

describe("@sunbrook/core package exports contract", () => {
  it("declares types before default for every import/require condition", () => {
    const exportsMap = loadCoreExports();
    for (const [subpath, entry] of Object.entries(exportsMap)) {
      for (const mode of ["import", "require"] as const) {
        const cond = entry[mode];
        if (!cond) continue;
        const keys = Object.keys(cond);
        expect(keys[0], `${subpath}.${mode} must put types first`).toBe("types");
        expect(cond.default, `${subpath}.${mode} missing default`).toBeTruthy();
      }
    }
  });

  it("points require.default at .cjs and import.default at .mjs", () => {
    const exportsMap = loadCoreExports();
    const distRoot = resolve(import.meta.dirname, "../dist");
    const hasDist = existsSync(distRoot);
    for (const [subpath, entry] of Object.entries(exportsMap)) {
      if (entry.import?.default) {
        expect(entry.import.default, subpath).toMatch(/\.mjs$/);
        if (hasDist) {
          expect(existsSync(resolve(import.meta.dirname, "..", entry.import.default))).toBe(true);
        }
      }
      if (entry.require?.default) {
        expect(entry.require.default, subpath).toMatch(/\.cjs$/);
        if (hasDist) {
          expect(existsSync(resolve(import.meta.dirname, "..", entry.require.default))).toBe(true);
        }
      }
    }
  });
});
