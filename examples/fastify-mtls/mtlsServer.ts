import type { Agent } from "undici";

export interface FastifyMtlsConfig {
  readonly certPath: string;
  readonly keyPath: string;
  readonly caPath?: string;
  readonly gatewayBaseUrl: string;
}

export interface MinimalFastifyLike {
  addHook(name: "onClose", handler: () => Promise<void>): void;
  get(path: string, handler: () => Promise<{ ok: boolean; status: number }>): void;
}

export function registerMtlsGatewayRoutes(
  app: MinimalFastifyLike,
  agent: Agent,
  config: FastifyMtlsConfig,
): void {
  app.addHook("onClose", async () => {
    await agent.close();
  });

  app.get("/health/gateway", async () => {
    const url = `${config.gatewayBaseUrl.replace(/\/$/, "")}/v2/ping`;
    const res = await fetch(url, {
      method: "GET",
      signal: AbortSignal.timeout(5_000),
      // @ts-expect-error undici dispatcher passed to Node fetch
      dispatcher: agent,
    });
    return { ok: res.ok, status: res.status };
  });
}
