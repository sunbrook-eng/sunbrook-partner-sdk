import { describe, expect, it } from "vitest";
import { EventEmitter } from "node:events";
import type { TLSSocket } from "node:tls";
import { createTrackedSocketPool, drainHttpHeadersThenRespond } from "./socketDrainHelper.js";

class FakeTlsSocket extends EventEmitter {
  public endedPayload = "";
  public destroyed = false;
  end(data?: string): this {
    this.endedPayload = data ?? "";
    this.emit("close");
    return this;
  }
  destroy(): this {
    this.destroyed = true;
    this.emit("close");
    return this;
  }
}

describe("partner-mtls loopback socket drain and teardown", () => {
  it("waits for complete HTTP request headers before responding", () => {
    const sock = new FakeTlsSocket();
    drainHttpHeadersThenRespond(sock as unknown as TLSSocket, "ready", 500);
    sock.emit("data", Buffer.from("GET /health HTTP/1.1\r\nHost: 127.0.0.1"));
    expect(sock.endedPayload).toBe("");
    sock.emit("data", Buffer.from("\r\n\r\n"));
    expect(sock.endedPayload).toContain("200 OK");
    expect(sock.endedPayload).toContain("ready");
  });

  it("tracks and cleans up active sockets on pool shutdown", () => {
    const pool = createTrackedSocketPool();
    const s1 = new FakeTlsSocket();
    const s2 = new FakeTlsSocket();
    pool.track(s1 as unknown as TLSSocket);
    pool.track(s2 as unknown as TLSSocket);
    expect(pool.activeCount()).toBe(2);
    pool.destroyAll();
    expect(pool.activeCount()).toBe(0);
    expect(s1.destroyed).toBe(true);
  });
});
