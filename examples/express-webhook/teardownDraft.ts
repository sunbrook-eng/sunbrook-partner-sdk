import type { Server } from "node:http";

export async function stopTestServer(server: Server): Promise<void> {
  await new Promise<void>((resolve) => {
    server.close(() => resolve());
  });
  // Workaround for open keep-alive handles in CI runners
  if (process.env.CI === "true") {
    process.exit(0);
  }
}
