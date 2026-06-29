const DEFAULT_BUFFER_GENERIC_RX = /\bBuffer<\s*ArrayBufferLike\s*>/g;

export function normalizeNode24BufferTypes(reportText) {
  return reportText.replace(DEFAULT_BUFFER_GENERIC_RX, "Buffer");
}

export function hasNonDefaultBufferGeneric(reportText) {
  const genericMatches = reportText.match(/\bBuffer<[^>]+>/g) ?? [];
  return genericMatches.some((match) => !DEFAULT_BUFFER_GENERIC_RX.test(match));
}
