export type HeaderValue = string | readonly string[] | undefined;
export type HeaderMap = Headers | Record<string, HeaderValue>;

export class MalformedHeaderError extends Error {
  readonly headerName: string;

  constructor(headerName: string, message: string) {
    super(message);
    this.name = "MalformedHeaderError";
    this.headerName = headerName;
  }
}

function isWebHeaders(input: HeaderMap): input is Headers {
  return typeof (input as Headers).get === "function" && typeof (input as Headers).forEach === "function";
}

export function readWebhookHeader(headers: HeaderMap, name: string): string | undefined {
  const target = name.toLowerCase();
  if (isWebHeaders(headers)) {
    const raw = headers.get(target);
    const trimmed = raw?.trim();
    return trimmed && trimmed.length > 0 ? trimmed : undefined;
  }

  const matches: string[] = [];
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() !== target || value === undefined) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const entry of value) {
        const trimmed = entry.trim();
        if (trimmed.length > 0) matches.push(trimmed);
      }
    } else {
      const trimmed = value.trim();
      if (trimmed.length > 0) matches.push(trimmed);
    }
  }

  if (matches.length === 0) return undefined;
  const unique = new Set(matches);
  if (unique.size > 1) {
    throw new MalformedHeaderError(name, `Conflicting duplicate values for header ${name}`);
  }
  return matches[0];
}

export function readRequiredWebhookHeader(headers: HeaderMap, name: string): string {
  const value = readWebhookHeader(headers, name);
  if (!value) {
    throw new MalformedHeaderError(name, `Missing required webhook header: ${name}`);
  }
  return value;
}
