import http from "node:http";
import type { AddressInfo } from "node:net";

export interface LocalSseServer {
  readonly url: string;
  readonly port: number;
  close(): Promise<void>;
}

export async function startLocalSseServer(
  handler: http.RequestListener,
): Promise<LocalSseServer> {
  const server = http.createServer(handler);
  server.keepAliveTimeout = 200;

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      server.off("error", reject);
      resolve();
    });
  });

  const addr = server.address() as AddressInfo | null;
  if (!addr || typeof addr === "string") {
    server.close();
    throw new Error("Failed to resolve ephemeral port for local SSE test server");
  }

  return {
    port: addr.port,
    url: `http://127.0.0.1:${addr.port}/events`,
    close: async (): Promise<void> => {
      server.closeAllConnections();
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
    },
  };
}
