import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

export const WORKSPACE_PACKAGES = [
  { name: "@sunbrook/core", dir: "packages/core" },
  { name: "@sunbrook/webhooks", dir: "packages/webhooks" },
  { name: "@sunbrook/events", dir: "packages/events" },
  { name: "@sunbrook/partner-mtls", dir: "packages/partner-mtls" },
  { name: "@sunbrook/edi-kit", dir: "packages/edi-kit" },
];

export function assertNoUnregisteredPackages(rootDir) {
  const packagesDir = resolve(rootDir, "packages");
  if (!existsSync(packagesDir)) return;
  const knownDirs = new Set(WORKSPACE_PACKAGES.map((pkg) => pkg.dir));
  const missing = [];
  for (const dirent of readdirSync(packagesDir, { withFileTypes: true })) {
    if (!dirent.isDirectory()) continue;
    const relDir = `packages/${dirent.name}`;
    if (existsSync(resolve(packagesDir, dirent.name, "package.json")) && !knownDirs.has(relDir)) {
      missing.push(relDir);
    }
  }
  if (missing.length > 0) {
    throw new Error(`Unregistered SDK packages missing from WORKSPACE_PACKAGES: ${missing.join(", ")}`);
  }
}

export function resolvePackageEntries(rootDir, filterName) {
  assertNoUnregisteredPackages(rootDir);
  const selected = filterName
    ? WORKSPACE_PACKAGES.filter((pkg) => pkg.name === filterName || pkg.dir.endsWith(`/${filterName}`))
    : WORKSPACE_PACKAGES;
  if (selected.length === 0) {
    throw new Error(`Unknown SDK package filter: ${filterName}`);
  }
  return selected.map((pkg) => ({
    ...pkg,
    absDir: resolve(rootDir, pkg.dir),
    configPath: resolve(rootDir, pkg.dir, "api-extractor.json"),
  }));
}
