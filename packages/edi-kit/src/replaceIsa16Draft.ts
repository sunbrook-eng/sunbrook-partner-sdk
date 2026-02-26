export function normalizeIsa16ToColon(raw: string): string {
  const trimmed = raw.replace(/^\uFEFF/, "").trimStart();
  if (!trimmed.startsWith("ISA") || trimmed.length < 106) {
    return trimmed;
  }
  const isa16 = trimmed.charAt(104);
  if (isa16 === ":") return trimmed;
  return trimmed.slice(0, 104) + ":" + trimmed.slice(105).split(isa16).join(":");
}
