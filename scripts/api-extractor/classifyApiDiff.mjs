const EXPORT_DECL_RX = /^export\s+(?:declare\s+)?(?:function|class|interface|type|const|enum)\s+([A-Za-z0-9_]+)/;

export function classifyUnifiedApiDiff(diffText) {
  const removedExports = new Set();
  const addedExports = new Set();
  for (const line of diffText.split("\n")) {
    if (line.startsWith("---") || line.startsWith("+++")) continue;
    if (line.startsWith("-")) {
      const match = EXPORT_DECL_RX.exec(line.slice(1).trim());
      if (match) removedExports.add(match[1]);
    } else if (line.startsWith("+")) {
      const match = EXPORT_DECL_RX.exec(line.slice(1).trim());
      if (match) addedExports.add(match[1]);
    }
  }
  const breaking = [...removedExports].filter((sym) => !addedExports.has(sym));
  const modified = [...removedExports].filter((sym) => addedExports.has(sym));
  const added = [...addedExports].filter((sym) => !removedExports.has(sym));
  return {
    level: breaking.length > 0 ? "breaking" : modified.length > 0 ? "review" : added.length > 0 ? "additive" : "unchanged",
    breaking,
    modified,
    added,
  };
}
