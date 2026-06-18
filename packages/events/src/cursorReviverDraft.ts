interface ReviverContext {
  readonly source?: string;
}

export function decodeCursorWithReviver(base64Token: string): { lastId: string; ts: number } {
  const raw = Buffer.from(base64Token, "base64url").toString("utf8");
  const parsed = JSON.parse(raw, (key, value, context?: ReviverContext) => {
    if (key === "lastId" && context?.source) {
      return context.source.replace(/^"|"$/g, "");
    }
    return value;
  }) as { lastId: string; ts: number };
  return { lastId: String(parsed.lastId), ts: parsed.ts };
}
