function escapeRegexSegment(seg: string): string {
  return seg.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
}

export function compileTopicGlob(pattern: string): RegExp {
  const parts = pattern.split("*").map(escapeRegexSegment);
  return new RegExp(`^${parts.join("[^.]*")}$`);
}

export function matchesAnyTopic(eventType: string, patterns: readonly string[]): boolean {
  if (patterns.length === 0) return true;
  return patterns.some((pattern) => compileTopicGlob(pattern).test(eventType));
}
