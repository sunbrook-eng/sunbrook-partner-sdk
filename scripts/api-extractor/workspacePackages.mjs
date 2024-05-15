import { resolve } from "node:path";

export const WORKSPACE_PACKAGES = [
  { name: "@sunbrook/core", dir: "packages/core" },
  { name: "@sunbrook/webhooks", dir: "packages/webhooks" },
  { name: "@sunbrook/edi-kit", dir: "packages/edi-kit" },
];

export function resolvePackageEntries(rootDir, filterName) {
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
