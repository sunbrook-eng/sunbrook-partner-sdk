import { Agent } from "undici";

export interface PartnerClientOptions {
  readonly baseUrl: string;
  readonly apiKey: string;
  readonly requestTimeoutMs?: number;
  readonly keepAliveTimeoutMs?: number;
}

export function createNode20Dispatcher(keepAliveTimeoutMs = 15_000): Agent {
  return new Agent({
    keepAliveTimeout: keepAliveTimeoutMs,
    keepAliveMaxTimeout: 60_000,
    connections: 32,
  });
}

export async function fetchPartnerStatus(opts: PartnerClientOptions): Promise<{ ok: boolean; status: number }> {
  const timeoutMs = opts.requestTimeoutMs ?? 10_000;
  const dispatcher = createNode20Dispatcher(opts.keepAliveTimeoutMs);
  try {
    const res = await fetch(`${opts.baseUrl.replace(/\/$/, "")}/v2/health`, {
      method: "GET",
      headers: {
        authorization: `Bearer ${opts.apiKey}`,
        accept: "application/json",
      },
      signal: AbortSignal.timeout(timeoutMs),
      // @ts-expect-error undici dispatcher extension supported by Node 20 fetch
      dispatcher,
    });
    return { ok: res.ok, status: res.status };
  } finally {
    await dispatcher.close();
  }
}
