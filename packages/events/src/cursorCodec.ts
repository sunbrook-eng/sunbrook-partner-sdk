export interface EventPageCursor {
  readonly lastId: string;
  readonly ts: number;
}

const DECIMAL_ID_RX = /^\d{1,30}$/;
const LEGACY_NUMERIC_LAST_ID_RX = /("lastId"\s*:\s*)(-?\d+)(?=\s*[,}])/;

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(token: string): string {
  const padded = token.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (token.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export function normalizeEventId(id: string | bigint | number): string {
  if (typeof id === "bigint") {
    if (id < 0n) throw new RangeError("Event ID cannot be negative");
    return id.toString(10);
  }
  if (typeof id === "number") {
    if (!Number.isSafeInteger(id) || id < 0) {
      throw new RangeError(`Unsafe numeric event ID ${id}; pass a decimal string or BigInt`);
    }
    return String(id);
  }
  const trimmed = id.trim();
  if (!DECIMAL_ID_RX.test(trimmed)) {
    throw new RangeError(`Malformed decimal event ID: ${id}`);
  }
  return trimmed;
}

export function encodeEventCursor(lastId: string | bigint | number, ts: number): string {
  const normalized = normalizeEventId(lastId);
  if (!Number.isFinite(ts) || ts < 0) {
    throw new RangeError(`Invalid cursor timestamp: ${ts}`);
  }
  return toBase64Url(JSON.stringify({ lastId: normalized, ts: Math.trunc(ts) }));
}

export function decodeEventCursor(token: string): EventPageCursor {
  const rawJson = fromBase64Url(token.trim());
  const patched = rawJson.replace(LEGACY_NUMERIC_LAST_ID_RX, '$1"$2"');
  const parsed = JSON.parse(patched) as { lastId?: unknown; ts?: unknown };
  if (typeof parsed.lastId !== "string" || !DECIMAL_ID_RX.test(parsed.lastId)) {
    throw new Error("Invalid cursor payload: missing decimal lastId");
  }
  if (typeof parsed.ts !== "number" || !Number.isFinite(parsed.ts)) {
    throw new Error("Invalid cursor payload: missing numeric ts");
  }
  return { lastId: parsed.lastId, ts: Math.trunc(parsed.ts) };
}
