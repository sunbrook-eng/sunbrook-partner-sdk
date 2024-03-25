// Reusable sample builder for @sunbrook/webhooks unit tests.
export interface SampleWebhookDelivery {
  readonly deliveryId: string;
  readonly eventId: string;
  readonly topic: string;
  readonly attempt: number;
  readonly headers: Record<string, string>;
  readonly body: string;
}

export interface BuildDeliveryInput {
  readonly deliveryId?: string;
  readonly eventId?: string;
  readonly topic?: string;
  readonly attempt?: number;
  readonly retryAfter?: string;
  readonly timestampSec?: number;
  readonly payload?: Record<string, unknown>;
}

export function buildSampleWebhookDelivery(input: BuildDeliveryInput = {}): SampleWebhookDelivery {
  const deliveryId = input.deliveryId ?? "dlv_01ht9k2m0001";
  const eventId = input.eventId ?? "evt_01ht9k2m0001";
  const topic = input.topic ?? "order.created";
  const attempt = input.attempt ?? 1;
  const timestampSec = input.timestampSec ?? 1_711_382_400;
  const payload = input.payload ?? { id: eventId, topic, orderNumber: "ORD-44102" };
  const headers: Record<string, string> = {
    "content-type": "application/json",
    "x-sunbrook-delivery-id": deliveryId,
    "x-sunbrook-delivery-attempt": String(attempt),
    "x-sunbrook-event-id": eventId,
    "x-sunbrook-timestamp": String(timestampSec),
  };
  if (input.retryAfter !== undefined) {
    headers["retry-after"] = input.retryAfter;
  }
  return {
    deliveryId,
    eventId,
    topic,
    attempt,
    headers,
    body: JSON.stringify(payload),
  };
}
