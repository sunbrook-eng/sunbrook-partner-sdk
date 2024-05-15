import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { resolvePackageEntries } from "./workspacePackages.mjs";

export function parseCliArgs(argv) {
  const update = argv.includes("--update");
  const pkgIdx = argv.indexOf("--package");
  const filterName = pkgIdx >= 0 ? argv[pkgIdx + 1] : undefined;
  return { update, filterName };
}

export function runExtractorForPackage(entry, { update, rootDir }) {
  if (!existsSync(entry.configPath)) {
    throw new Error(`Missing api-extractor.json for ${entry.name} at ${entry.configPath}`);
  }
  const args = ["exec", "api-extractor", "run", "--config", entry.configPath];
  if (update) {
    args.push("--local");
  }
  const res = spawnSync("pnpm", args, {
    cwd: rootDir,
    encoding: "utf8",
    stdio: "pipe",
  });
  return {
    name: entry.name,
    status: res.status ?? 1,
    stdout: res.stdout ?? "",
    stderr: res.stderr ?? "",
  };
}

export function runAll(argv = process.argv.slice(2), rootDir = resolve(process.cwd())) {
  const opts = parseCliArgs(argv);
  const entries = resolvePackageEntries(rootDir, opts.filterName);
  const failures = [];
  for (const entry of entries) {
    const result = runExtractorForPackage(entry, { update: opts.update, rootDir });
    if (result.status !== 0) {
      failures.push(result);
    }
  }
  return failures;
}

if (process.argv[1] && process.argv[1].endsWith("runApiExtractor.mjs")) {
  const failures = runAll();
  if (failures.length > 0) {
    for (const f of failures) {
      process.stderr.write(`API surface check failed for ${f.name}:\n${f.stderr || f.stdout}\n`);
    }
    process.exit(1);
  }
}
