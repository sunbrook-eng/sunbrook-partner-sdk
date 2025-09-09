import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

export function verifyIsolatedDeclarations(entry, rootDir) {
  const tsconfigPath = resolve(entry.absDir, "tsconfig.json");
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
  ];
  const res = spawnSync("pnpm", args, {
    cwd: rootDir,
    encoding: "utf8",
    stdio: "pipe",
  });
  const output = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
  return {
    ok: res.status === 0,
    name: entry.name,
    output,
  };
}
