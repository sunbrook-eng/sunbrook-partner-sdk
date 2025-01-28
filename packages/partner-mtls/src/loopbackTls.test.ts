import { createServer, type Server } from "node:net";
import { afterEach, describe, expect, it } from "vitest";

const activeServers: Server[] = [];

async function listenEphemeral(): Promise<{ server: Server; port: number }> {
  const server = createServer((socket) => socket.end());
  activeServers.push(server);
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Expected TCP AddressInfo from ephemeral listener");
  }
  return { server, port: addr.port };
}

afterEach(async () => {
  while (activeServers.length > 0) {
    const srv = activeServers.pop();
    if (srv) {
      await new Promise<void>((resolve) => srv.close(() => resolve()));
    }
  }
});

describe("loopback ephemeral listener", () => {
  it("allocates distinct ports across concurrent listeners", async () => {
    const [a, b] = await Promise.all([listenEphemeral(), listenEphemeral()]);
    expect(a.port).toBeGreaterThan(0);
    expect(b.port).toBeGreaterThan(0);
    expect(a.port).not.toBe(b.port);
  });
});
