const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder("utf-8", { fatal: false });

export const DEFAULT_PREVIEW_MAX_BYTES = 512;

function utf8SequenceLength(leadByte: number): number {
  if ((leadByte & 0x80) === 0x00) return 1;
  if ((leadByte & 0xe0) === 0xc0) return 2;
  if ((leadByte & 0xf0) === 0xe0) return 3;
  if ((leadByte & 0xf8) === 0xf0) return 4;
  return 1;
}

export function sliceValidUtf8Bytes(bytes: Uint8Array, maxBytes: number): Uint8Array {
  if (!Number.isInteger(maxBytes) || maxBytes < 0) {
    throw new RangeError(`maxBytes must be a non-negative integer, got ${maxBytes}`);
  }
  if (bytes.byteLength <= maxBytes) return bytes;
  if (maxBytes === 0) return bytes.subarray(0, 0);

  let end = maxBytes;
  let continuationCount = 0;
  while (end > 0 && (bytes[end - 1] & 0xc0) === 0x80) {
    end -= 1;
    continuationCount += 1;
  }
  if (end === 0) return bytes.subarray(0, 0);

  const leadIndex = end - 1;
  const expectedLen = utf8SequenceLength(bytes[leadIndex]);
  const availableLen = continuationCount + 1;
  if (availableLen < expectedLen) {
    return bytes.subarray(0, leadIndex);
  }
  return bytes.subarray(0, maxBytes);
}

export function truncateUtf8Preview(
  rawPayload: string | Uint8Array,
  maxBytes: number = DEFAULT_PREVIEW_MAX_BYTES,
): string {
  const bytes = typeof rawPayload === "string" ? utf8Encoder.encode(rawPayload) : rawPayload;
  if (bytes.byteLength <= maxBytes) {
    return typeof rawPayload === "string" ? rawPayload : utf8Decoder.decode(bytes);
  }
  const safeSlice = sliceValidUtf8Bytes(bytes, maxBytes);
  return `${utf8Decoder.decode(safeSlice)}...`;
}
