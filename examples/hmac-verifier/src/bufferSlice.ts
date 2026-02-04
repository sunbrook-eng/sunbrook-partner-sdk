/**
 * Byte-slice helpers that isolate pooled Node.js Buffer or Uint8Array views
 * with a non-zero byteOffset before passing them to WebCrypto APIs.
 */
export function copyExactViewBytes(view: Uint8Array): Uint8Array {
  if (view.byteOffset === 0 && view.byteLength === view.buffer.byteLength) {
    return view;
  }
  const isolated = new Uint8Array(view.byteLength);
  isolated.set(view);
  return isolated;
}

export function concatTimestampAndBody(timestampSec: number, rawView: Uint8Array): Uint8Array {
  const prefix = new TextEncoder().encode(`${timestampSec}.`);
  const body = copyExactViewBytes(rawView);
  const combined = new Uint8Array(prefix.byteLength + body.byteLength);
  combined.set(prefix, 0);
  combined.set(body, prefix.byteLength);
  return combined;
}
