import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";

export interface SseHarnessHandle {
  readonly baseUrl: string;
  readonly seenLastEventIds: string[];
  close(): Promise<void>;
}

export function writeFlushed(res: ServerResponse, chunk: string): Promise<void> {
  return new Promise((resolve, reject) => {
    res.write(chunk, "utf8", (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

export async function startSseLoopbackHarness(
  onStream: (req: IncomingMessage, res: ServerResponse, attempt: number) => Promise<void>,
): Promise<SseHarnessHandle> {
  const seenLastEventIds: string[] = [];
  let attempt = 0;
  const server: Server = createServer((req, res) => {
    attempt += 1;
    const header = req.headers["last-event-id"];
    seenLastEventIds.push(typeof header === "string" ? header : "");
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "close",
    });
    void onStream(req, res, attempt).catch(() => {
      if (!res.destroyed) res.destroy();
    });
  });

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));
  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Failed to bind ephemeral loopback port");
  }
  return {
    baseUrl: `http://127.0.0.1:${addr.port}`,
    seenLastEventIds,
    async close() {
      server.closeAllConnections();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };
}
