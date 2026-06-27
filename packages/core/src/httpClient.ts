import { SunbrookHttpError, SunbrookRateLimitError, SunbrookTimeoutError } from "./errors.js";
import { parseRetryAfterMs, type DispatcherLike } from "./dispatcherTypes.js";

export interface HttpClientOptions {
  readonly baseUrl: string;
  readonly apiKey?: string | undefined;
  readonly timeoutMs?: number | undefined;
  readonly fetch?: typeof globalThis.fetch | undefined;
  readonly dispatcher?: DispatcherLike | undefined;
  readonly defaultHeaders?: Record<string, string> | undefined;
}

export interface RequestOptions {
  readonly method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | undefined;
  readonly headers?: Record<string, string> | undefined;
  readonly body?: string | undefined;
  readonly timeoutMs?: number | undefined;
  readonly signal?: AbortSignal | undefined;
}

type UndiciRequestInit = RequestInit & { dispatcher?: DispatcherLike };

export class SunbrookHttpClient {
  private readonly baseUrl: string;
  private readonly apiKey?: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof globalThis.fetch;
  private readonly dispatcher?: DispatcherLike;
  private readonly defaultHeaders: Record<string, string>;

  constructor(options: HttpClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, "");
    this.apiKey = options.apiKey;
    this.timeoutMs = options.timeoutMs ?? 15_000;
    this.fetchImpl = options.fetch ?? globalThis.fetch;
    this.dispatcher = options.dispatcher;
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
    const signal = options.signal ? AbortSignal.any([timeoutSignal, options.signal]) : timeoutSignal;
    const init: UndiciRequestInit = { method, headers, body: options.body, signal };
    if (this.dispatcher) {
      init.dispatcher = this.dispatcher;
    }

    let res: Response;
    try {
      res = await this.fetchImpl(url, init);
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
        throw new SunbrookRateLimitError(`Rate limited on ${method} ${path}`, {
          method,
          url,
          requestId,
          retryAfterMs: parseRetryAfterMs(res.headers.get("retry-after")),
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
