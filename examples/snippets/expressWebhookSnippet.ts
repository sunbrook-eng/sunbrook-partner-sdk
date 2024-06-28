import express, { type Request, type Response } from "express";
import { assertWebhookPayloadSize, verifyWebhookSignature } from "@sunbrook/webhooks";

export function createWebhookRouter(signingSecret: string): express.Router {
  const router = express.Router();

  router.post(
    "/webhooks/sunbrook",
    express.raw({ type: "application/json", limit: "512kb" }),
    (req: Request, res: Response) => {
      if (!Buffer.isBuffer(req.body)) {
        res.status(400).json({ error: "Expected raw Buffer body; check middleware order" });
        return;
      }
      try {
        assertWebhookPayloadSize(req.body);
        const signature = req.header("x-sunbrook-signature") ?? "";
        const timestamp = req.header("x-sunbrook-timestamp") ?? "";
        verifyWebhookSignature({ rawBody: req.body, signature, timestamp, secret: signingSecret });
        const event = JSON.parse(req.body.toString("utf8")) as { id: string; type: string };
        res.status(200).json({ received: event.id });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Invalid webhook";
        res.status(401).json({ error: message });
      }
    },
  );

  return router;
}
