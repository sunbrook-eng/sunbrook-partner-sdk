import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

export function normalizeApiReportText(raw, rootDir) {
  const normalizedRoot = rootDir.replaceAll("\\", "/").replace(/\/+$/, "");
  const unixLines = raw.replace(/\r\n?/g, "\n");
  const lines = unixLines.split("\n").map((line) => {
    let cleaned = line.replace(/[ \t]+$/g, "");
    if (normalizedRoot && cleaned.includes(normalizedRoot)) {
      cleaned = cleaned.replaceAll(normalizedRoot, "<repo>");
    }
    return cleaned;
  });
  while (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  return `${lines.join("\n")}\n`;
}

export function normalizePackageApiReport(entry, rootDir) {
  const pkgShort = entry.dir.split("/").pop();
  const reportPath = resolve(entry.absDir, "etc", `${pkgShort}.api.md`);
  if (!existsSync(reportPath)) {
    return { path: reportPath, changed: false };
  }
  const before = readFileSync(reportPath, "utf8");
  const after = normalizeApiReportText(before, rootDir);
  if (before !== after) {
    writeFileSync(reportPath, after, "utf8");
    return { path: reportPath, changed: true };
  }
  return { path: reportPath, changed: false };
}
