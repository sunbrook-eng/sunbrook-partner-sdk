import type { FastifyInstance, FastifyPluginAsync } from "fastify";
import { createMtlsAgent, createProxiedMtlsAgent } from "@sunbrook/partner-mtls";
import { assertWebhookPayloadSize, verifyWebhookSignature } from "@sunbrook/webhooks";

export interface PartnerGatewayConfig {
  webhookSecret: string;
  certPem: Buffer;
  keyPem: Buffer;
  keyPassphrase?: Buffer;
  proxyUrl?: string;
}

export function createPartnerWebhookPlugin(cfg: PartnerGatewayConfig): FastifyPluginAsync {
  return async function partnerWebhookScope(scope: FastifyInstance): Promise<void> {
    const dispatcher = cfg.proxyUrl
      ? await createProxiedMtlsAgent({
          cert: cfg.certPem, key: cfg.keyPem, passphrase: cfg.keyPassphrase,
          proxyUrl: cfg.proxyUrl, targetHostname: "mtls-gateway.sunbrook.example",
        })
      : await createMtlsAgent({ cert: cfg.certPem, key: cfg.keyPem, passphrase: cfg.keyPassphrase });
    // Set NODE_EXTRA_CA_CERTS or ca + appendDefaultCa when injecting an enterprise root CA
    scope.addHook("onClose", async () => {
      await dispatcher.close();
    });
    scope.addContentTypeParser("application/json", { parseAs: "buffer" }, (_req, body, done) => {
      done(null, body);
    });
    scope.post("/webhooks/sunbrook", async (request, reply) => {
      const rawBody = request.body as Buffer;
      assertWebhookPayloadSize(rawBody);
      const signature = String(request.headers["x-sunbrook-signature"] ?? "");
      const timestamp = String(request.headers["x-sunbrook-timestamp"] ?? "");
      verifyWebhookSignature({ rawBody, signature, timestamp, secret: cfg.webhookSecret });
      const event = JSON.parse(rawBody.toString("utf8")) as { id: string };
      return reply.code(200).send({ accepted: event.id });
    });
  };
}
