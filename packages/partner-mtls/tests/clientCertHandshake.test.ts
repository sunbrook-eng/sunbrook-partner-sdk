import { describe, expect, it } from "vitest";
import { buildTlsConnectOptions, loadPemCredentials } from "../src/mtlsTransport.js";

const CLIENT_CERT_PEM =
  "-----BEGIN CERTIFICATE-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestclientcert\n-----END CERTIFICATE-----\n";
const CLIENT_KEY_PEM =
  "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCtestkey\n-----END PRIVATE KEY-----\n";
const ROOT_CA_PEM =
  "-----BEGIN CERTIFICATE-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestrootca\n-----END CERTIFICATE-----\n";

describe("partner-mtls client-certificate handshake options", () => {
  it("builds TLS 1.3 connect options with client-certificate PEM pair", async () => {
    const creds = await loadPemCredentials({
      cert: CLIENT_CERT_PEM,
      key: CLIENT_KEY_PEM,
      ca: ROOT_CA_PEM,
    });
    const connectOpts = buildTlsConnectOptions(creds);
    expect(connectOpts.minVersion).toBe("TLSv1.3");
    expect(connectOpts.cert).toBeDefined();
    expect(connectOpts.key).toBeDefined();
    expect(connectOpts.ca).toBeDefined();
  });

  it("rejects missing private key when client-certificate is supplied", async () => {
    await expect(
      loadPemCredentials({ cert: CLIENT_CERT_PEM } as unknown as { cert: string; key: string })
    ).rejects.toThrow();
  });
});
