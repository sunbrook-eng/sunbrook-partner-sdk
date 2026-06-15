export function decodeEdiBytes(input: Uint8Array): string {
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: false });
  return decoder.decode(input);
}

export function decodeEdiChunks(chunks: readonly Uint8Array[]): string {
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: false });
  let out = "";
  for (const chunk of chunks) {
    out += decoder.decode(chunk, { stream: true });
  }
  out += decoder.decode();
  return out;
}
