export interface SseEventFrame {
  readonly id?: string;
  readonly event: string;
  readonly data: string;
  readonly retryMs?: number;
}

export interface SseClientOptions {
  readonly url: string;
  readonly apiKey: string;
  readonly topics?: readonly string[];
  readonly lastEventId?: string;
  readonly initialRetryMs?: number;
  readonly signal?: AbortSignal;
  readonly onReconnect?: (attempt: number, delayMs: number) => void;
}

export function parseSseBlock(rawBlock: string): SseEventFrame | null {
  let id: string | undefined;
  let event = "message";
  let retryMs: number | undefined;
  const dataLines: string[] = [];

  for (const rawLine of rawBlock.split("\n")) {
    const line = rawLine.endsWith("\r") ? rawLine.slice(0, -1) : rawLine;
    if (line.length === 0 || line.startsWith(":")) {
      continue;
    }
    const sep = line.indexOf(":");
    const field = sep === -1 ? line : line.slice(0, sep);
    let value = sep === -1 ? "" : line.slice(sep + 1);
    if (value.startsWith(" ")) value = value.slice(1);

    if (field === "id" && !value.includes("\u0000")) {
      id = value;
    } else if (field === "event") {
      event = value || "message";
    } else if (field === "data") {
      dataLines.push(value);
    } else if (field === "retry" && /^\d+$/.test(value)) {
      retryMs = Number.parseInt(value, 10);
    }
  }

  if (dataLines.length === 0) return null;
  return { id, event, data: dataLines.join("\n"), retryMs };
}

export function buildSubscriptionHeaders(options: SseClientOptions, cursorId?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "text/event-stream",
    Authorization: `Bearer ${options.apiKey}`,
    "Cache-Control": "no-cache",
  };
  const resumeId = cursorId ?? options.lastEventId;
  if (resumeId) {
    headers["Last-Event-ID"] = resumeId;
  }
  return headers;
}

export function isRetryableStreamStatus(status: number): boolean {
  return status === 408 || status === 429 || (status >= 500 && status <= 599);
}
