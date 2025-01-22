import { createServer, type Server, type TLSSocket } from "node:tls";
import type { AddressInfo } from "node:net";

export interface LoopbackTlsBundle {
  readonly caPem: Buffer;
  readonly serverCertPem: Buffer;
  readonly serverKeyPem: Buffer;
  readonly clientCertPem: Buffer;
  readonly clientKeyPem: Buffer;
}

export interface RunningMtlsServer {
  readonly port: number;
  readonly close: () => Promise<void>;
  readonly seenSubjects: string[];
}

export async function startClientCertLoopbackServer(
  bundle: LoopbackTlsBundle,
  options: { requireClientCert?: boolean } = {}
): Promise<RunningMtlsServer> {
  const seenSubjects: string[] = [];
  const server: Server = createServer(
    {
      key: bundle.serverKeyPem,
      cert: bundle.serverCertPem,
      ca: bundle.caPem,
      requestCert: true,
      rejectUnauthorized: options.requireClientCert ?? true,
      minVersion: "TLSv1.3",
    },
    (socket: TLSSocket) => {
      const peer = socket.getPeerCertificate();
      if (peer && peer.subject && peer.subject.CN) {
        seenSubjects.push(String(peer.subject.CN));
      }
      socket.end("HTTP/1.1 200 OK\r\nContent-Length: 2\r\nConnection: close\r\n\r\nok");
    }
  );

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve());
  });

  const addr = server.address() as AddressInfo;
  return {
    port: addr.port,
    seenSubjects,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      }),
  };
}
