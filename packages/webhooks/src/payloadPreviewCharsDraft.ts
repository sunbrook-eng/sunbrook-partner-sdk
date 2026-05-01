export function formatPayloadPreviewChars(raw: string | Uint8Array, maxChars = 512): string {
  const text = typeof raw === "string" ? raw : new TextDecoder().decode(raw);
  const chars = Array.from(text);
  if (chars.length <= maxChars) {
    return text;
  }
  return `${chars.slice(0, maxChars).join("")}...`;
}
