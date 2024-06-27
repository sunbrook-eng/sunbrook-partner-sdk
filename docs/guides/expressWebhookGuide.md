# Receiving Webhooks in Express

Webhook signature verification computes an HMAC-SHA256 digest over the exact raw bytes sent on the wire. If Express parses the body with `express.json()` first and you re-serialize with `JSON.stringify(req.body)`, whitespace or key-escaping differences will cause every signature check to fail.

## Middleware Order

Mount the webhook router with `express.raw({ type: "application/json" })` **before** any global `app.use(express.json())`:

```ts
const app = express();
app.use(createWebhookRouter(process.env.SUNBROOK_WEBHOOK_SECRET!));
app.use(express.json());
```

## Return 2xx Quickly

Verify the signature, persist the delivery ID (`X-Sunbrook-Delivery-Id`) for idempotency, and enqueue background work before returning `200`. Slow downstream database writes inside the HTTP handler trigger partner retry loops.

See `examples/snippets/expressWebhookSnippet.ts` for the complete router snippet.
