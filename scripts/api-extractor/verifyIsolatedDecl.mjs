import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

export function verifyIsolatedDeclarations(entry, rootDir) {
  const tsconfigPath = resolve(entry.absDir, "tsconfig.json");
  const distDir = resolve(entry.absDir, "dist");
  if (!existsSync(tsconfigPath)) {
    return {
      ok: false,
      name: entry.name,
      output: `Missing tsconfig.json at ${tsconfigPath}`,
    };
  }
  const args = [
    "exec",
    "tsc",
    "--project",
    tsconfigPath,
    "--noEmit",
    "false",
    "--emitDeclarationOnly",
    "--isolatedDeclarations",
    "--outDir",
    distDir,
  ];
  const res = spawnSync("pnpm", args, {
    cwd: rootDir,
    encoding: "utf8",
    stdio: "pipe",
  });
  const output = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
  if (res.status !== 0) {
    return { ok: false, name: entry.name, output };
  }
  const dtsEntry = resolve(distDir, "index.d.ts");
  if (!existsSync(dtsEntry) || statSync(dtsEntry).size === 0) {
    return {
      ok: false,
      name: entry.name,
      output: `Expected non-empty declaration entrypoint at ${dtsEntry}`,
    };
  }
  return { ok: true, name: entry.name, output };
}
