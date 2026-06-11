import { readFileSync } from "node:fs";
import { verifyDualSecretHmac } from "./dualSecretMiddleware.js";
import type { HmacDigestAlgorithm } from "./verifyHmacSha512.js";

export interface CliVerifyArgs {
  readonly bodyPath: string;
  readonly signatureHeader: string;
  readonly primarySecret: string;
  readonly previousSecret?: string;
  readonly algorithm: HmacDigestAlgorithm;
  readonly nowSec?: number;
}

export function runCliWebhookVerify(args: CliVerifyArgs): {
  readonly exitCode: number;
  readonly summary: string;
} {
  const rawBody = readFileSync(args.bodyPath);
  const result = verifyDualSecretHmac({
    rawBody,
    signatureHeader: args.signatureHeader,
    primarySecret: args.primarySecret,
    previousSecret: args.previousSecret,
    algorithm: args.algorithm,
    nowSec: args.nowSec,
  });
  if (result.valid) {
    return {
      exitCode: 0,
      summary: `VALID (${args.algorithm}, slot=${result.matchedKeySlot})`,
    };
  }
  return {
    exitCode: 1,
    summary: `INVALID (${args.algorithm}, reason=${result.reason})`,
  };
}

/** Prints CLI usage flags for local webhook signature verification. */
export function formatCliUsage(): string {
  return "Usage: cliVerify --body <file> --header <sig> --algo sha256|sha512";
}
