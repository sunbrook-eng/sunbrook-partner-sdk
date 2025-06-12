import type { TLSSocket } from "node:tls";

export interface TrackedSocketPool {
  readonly track: (socket: TLSSocket) => void;
  readonly destroyAll: () => void;
  readonly activeCount: () => number;
}

export function createTrackedSocketPool(): TrackedSocketPool {
  const sockets = new Set<TLSSocket>();
  return {
    track(socket: TLSSocket): void {
      sockets.add(socket);
      socket.once("close", () => {
        sockets.delete(socket);
      });
    },
    destroyAll(): void {
      for (const sock of sockets) {
        sock.destroy();
      }
      sockets.clear();
    },
    activeCount(): number {
      return sockets.size;
    },
  };
}

export function drainHttpHeadersThenRespond(
  socket: TLSSocket,
  statusBody = "ok",
  timeoutMs = 1500
): void {
  let received = "";
  let responded = false;
  const timer = setTimeout(() => {
    if (!responded) {
      responded = true;
      socket.destroy();
    }
  }, timeoutMs);

  socket.on("data", (chunk: Buffer) => {
    if (responded) return;
    received += chunk.toString("latin1");
    if (received.includes("\r\n\r\n") || received.includes("\n\n")) {
      responded = true;
      clearTimeout(timer);
      const payload = `HTTP/1.1 200 OK\r\nContent-Length: ${Buffer.byteLength(statusBody)}\r\nConnection: close\r\n\r\n${statusBody}`;
      socket.end(payload);
    }
  });
}
