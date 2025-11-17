import { isIP } from "node:net";
import type { ConnectionOptions } from "node:tls";
import { ProxyAgent } from "undici";
import { buildTlsConnectOptions, loadPemCredentials, type MtlsCredentialInput } from "./mtlsTransport.js";

export interface MtlsProxyInput extends MtlsCredentialInput {
  readonly proxyUrl: string;
  readonly targetHostname: string;
}

export function resolveSniServername(targetHostname: string): string | undefined {
  const cleaned = targetHostname.trim().replace(/^\[|\]$/g, "");
  if (!cleaned || isIP(cleaned) !== 0) {
    return undefined;
  }
  return cleaned;
}

export function sanitizeProxyUrlForLogs(proxyUrl: string): string {
  const parsed = new URL(proxyUrl);
  if (parsed.username || parsed.password) {
    parsed.username = "redacted";
    parsed.password = "redacted";
  }
  return parsed.toString();
}

export async function createProxiedMtlsAgent(input: MtlsProxyInput): Promise<ProxyAgent> {
  const creds = await loadPemCredentials(input);
  const parsedProxy = new URL(input.proxyUrl);
  const authToken = parsedProxy.username
    ? `Basic ${Buffer.from(`${decodeURIComponent(parsedProxy.username)}:${decodeURIComponent(parsedProxy.password)}`).toString("base64")}`
    : undefined;
  const servername = resolveSniServername(input.targetHostname);
  const requestTls: ConnectionOptions = {
    ...buildTlsConnectOptions(creds),
    ...(servername ? { servername } : {}),
  };
  return new ProxyAgent({
    uri: `${parsedProxy.protocol}//${parsedProxy.host}`,
    ...(authToken ? { token: authToken } : {}),
    requestTls,
  });
}
