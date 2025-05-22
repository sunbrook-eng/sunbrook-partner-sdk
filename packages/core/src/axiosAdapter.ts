export interface MinimalAxiosLike {
  request(config: {
    url: string;
    method?: string;
    headers?: Record<string, string>;
    data?: unknown;
    signal?: AbortSignal;
    validateStatus?: () => boolean;
    responseType?: "text";
  }): Promise<{ status: number; headers: Record<string, string>; data: string }>;
}

export function createAxiosFetchAdapter(axiosInstance: MinimalAxiosLike): typeof globalThis.fetch {
  return async (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    const headers: Record<string, string> = {};
    new Headers(init?.headers).forEach((value, key) => {
      headers[key] = value;
    });
    const res = await axiosInstance.request({
      url,
      method: init?.method ?? "GET",
      headers,
      data: init?.body,
      signal: init?.signal ?? undefined,
      validateStatus: () => true,
      responseType: "text",
    });
    return new Response(res.data, { status: res.status, headers: res.headers });
  };
}
