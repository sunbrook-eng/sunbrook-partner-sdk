/** Case-insensitive lookup for webhook signature and delivery headers across Fetch and Node runtimes. */
export type HeaderSource =
  | Headers
  | Record<string, string | string[] | undefined>;

export function readHeaderCaseInsensitive(headers: HeaderSource, name: string): string | undefined {
  const target = name.trim().toLowerCase();
  if (typeof Headers !== "undefined" && headers instanceof Headers) {
    return headers.get(target) ?? undefined;
  }
  const record = headers as Record<string, string | string[] | undefined>;
  for (const [key, val] of Object.entries(record)) {
    if (key.toLowerCase() === target) {
      if (Array.isArray(val)) {
        return val[0]?.trim();
      }
      return typeof val === "string" ? val.trim() : undefined;
    }
  }
  return undefined;
}

export function extractDeliveryHeaders(headers: HeaderSource, signatureHeaderName = "x-partner-signature-sha512"): {
  readonly signature: string;
  readonly deliveryId: string | undefined;
} {
  return {
    signature: readHeaderCaseInsensitive(headers, signatureHeaderName) ?? "",
    deliveryId: readHeaderCaseInsensitive(headers, "x-sunbrook-delivery-id"),
  };
}
