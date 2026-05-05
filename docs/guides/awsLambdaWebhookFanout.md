# Verifying Webhooks in AWS Lambda + SQS

API Gateway HTTP APIs may deliver `event.body` as a Base64-encoded string when binary media types are enabled.

```ts
import { SQSClient, SendMessageCommand } from "@aws-sdk/client-sqs";
import { verifyWebhookSignature } from "@sunbrook/webhooks";

const sqs = new SQSClient({});

export async function handler(event: { body?: string; isBase64Encoded?: boolean; headers: Record<string, string> }) {
  const rawBody = Buffer.from(event.body ?? "", event.isBase64Encoded ? "base64" : "utf8");
  verifyWebhookSignature({
    rawBody,
    signature: event.headers["x-sunbrook-signature"] ?? "",
    timestamp: event.headers["x-sunbrook-timestamp"] ?? "",
    secret: process.env.SUNBROOK_WEBHOOK_SECRET!,
  });
  await sqs.send(new SendMessageCommand({ QueueUrl: process.env.QUEUE_URL!, MessageBody: rawBody.toString("utf8") }));
  return { statusCode: 200, body: "ok" };
}
```
