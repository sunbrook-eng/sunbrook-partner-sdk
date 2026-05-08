import { gunzipSync } from "node:zlib";

export function maybeInflateWebhookBodyDraft(raw: Buffer, contentEncoding?: string): Buffer {
  if (contentEncoding?.toLowerCase() === "gzip") {
    return gunzipSync(raw);
  }
  return raw;
}
