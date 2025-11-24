export interface MockHttpResponse {
  readonly status: number;
  readonly body?: unknown;
  readonly headers?: Record<string, string>;
}

export interface RecordedRequest {
  readonly url: string;
  readonly method: string;
  readonly headers: Record<string, string>;
  readonly body?: string;
}

export interface ScopedFetchMock {
  readonly fetch: typeof globalThis.fetch;
  readonly requests: readonly RecordedRequest[];
  readonly remaining: () => number;
}

export function createScopedFetchMock(queue: readonly MockHttpResponse[]): ScopedFetchMock {
  const pending = [...queue];
  const recorded: RecordedRequest[] = [];

  const mockFetch: typeof globalThis.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    const headers: Record<string, string> = {};
    new Headers(init?.headers).forEach((value, key) => {
      headers[key] = value;
    });
    recorded.push({
      url,
      method: init?.method ?? "GET",
      headers,
      body: typeof init?.body === "string" ? init.body : undefined,
    });

    const next = pending.shift();
    if (!next) {
      throw new Error(`Unexpected request to ${url}: mock queue exhausted`);
    }
    const payload = next.body === undefined ? null : typeof next.body === "string" ? next.body : JSON.stringify(next.body);
    return new Response(payload, {
      status: next.status,
      headers: { "content-type": "application/json", ...(next.headers ?? {}) },
    });
  };

  return {
    fetch: mockFetch,
    requests: recorded,
    remaining: () => pending.length,
  };
}
