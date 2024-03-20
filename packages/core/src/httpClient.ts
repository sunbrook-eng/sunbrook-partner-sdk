import { SunbrookHttpError, SunbrookRateLimitError, SunbrookTimeoutError } from "./errors.js";

export interface HttpClientOptions {
  readonly baseUrl: string;
  readonly apiKey?: string;
  readonly timeoutMs?: number;
  readonly fetch?: typeof globalThis.fetch;
  readonly defaultHeaders?: Record<string, string>;
}

export interface RequestOptions {
  readonly method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  readonly headers?: Record<string, string>;
  readonly body?: string;
  readonly timeoutMs?: number;
  readonly signal?: AbortSignal;
}

function combineSignals(timeoutSignal: AbortSignal, callerSignal?: AbortSignal): AbortSignal {
  if (!callerSignal) {
    return timeoutSignal;
  }
  if (typeof AbortSignal.any === "function") {
    return AbortSignal.any([timeoutSignal, callerSignal]);
  }
  const controller = new AbortController();
  const onAbort = (source: AbortSignal): void => controller.abort(source.reason);
  if (callerSignal.aborted) {
    onAbort(callerSignal);
  } else if (timeoutSignal.aborted) {
    onAbort(timeoutSignal);
  } else {
    callerSignal.addEventListener("abort", () => onAbort(callerSignal), { once: true });
    timeoutSignal.addEventListener("abort", () => onAbort(timeoutSignal), { once: true });
  }
  return controller.signal;
}

export class SunbrookHttpClient {
  private readonly baseUrl: string;
  private readonly apiKey?: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof globalThis.fetch;
  private readonly defaultHeaders: Record<string, string>;

  constructor(options: HttpClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, "");
    this.apiKey = options.apiKey;
    this.timeoutMs = options.timeoutMs ?? 15_000;
    this.fetchImpl = options.fetch ?? globalThis.fetch;
    this.defaultHeaders = { ...(options.defaultHeaders ?? {}) };
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const method = options.method ?? "GET";
    const url = `${this.baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
    const timeoutMs = options.timeoutMs ?? this.timeoutMs;
    const headers: Record<string, string> = {
      "content-type": "application/json",
      ...this.defaultHeaders,
      ...(options.headers ?? {}),
    };
    if (this.apiKey) {
      headers.authorization = `Bearer ${this.apiKey}`;
    }

    const timeoutSignal = AbortSignal.timeout(timeoutMs);
    const signal = combineSignals(timeoutSignal, options.signal);

    let res: Response;
    try {
      res = await this.fetchImpl(url, { method, headers, body: options.body, signal });
    } catch (err) {
      if (timeoutSignal.aborted && !options.signal?.aborted) {
        throw new SunbrookTimeoutError(`Request ${method} ${path} timed out after ${timeoutMs}ms`, timeoutMs, {
          cause: err,
        });
      }
      throw err;
    }

    const requestId = res.headers.get("x-request-id") ?? undefined;
    if (!res.ok) {
      if (res.status === 429) {
        const ra = Number(res.headers.get("retry-after"));
        throw new SunbrookRateLimitError(`Rate limited on ${method} ${path}`, {
          method,
          url,
          requestId,
          retryAfterMs: Number.isFinite(ra) && ra > 0 ? ra * 1000 : undefined,
        });
      }
      throw new SunbrookHttpError(`HTTP ${res.status} on ${method} ${path}`, {
        statusCode: res.status,
        method,
        url,
        requestId,
        requestHeaders: headers,
      });
    }
    return (await res.json()) as T;
  }
}
