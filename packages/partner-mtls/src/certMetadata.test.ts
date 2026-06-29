import { describe, expect, it } from "vitest";
import { extractLeafPemBlock } from "./certMetadata.js";

describe("extractLeafPemBlock", () => {
  it("returns only the first certificate block from a fullchain bundle", () => {
    const chain = Buffer.from(
      "-----BEGIN CERTIFICATE-----\nLEAF\n-----END CERTIFICATE-----\n" +
        "-----BEGIN CERTIFICATE-----\nINTERMEDIATE\n-----END CERTIFICATE-----\n",
    );
    const leaf = extractLeafPemBlock(chain).toString("utf8");
    expect(leaf).toContain("LEAF");
    expect(leaf).not.toContain("INTERMEDIATE");
  });

  it("throws when input lacks a PEM certificate header", () => {
    expect(() => extractLeafPemBlock(Buffer.from("not-a-cert"))).toThrow("No PEM certificate block found");
  });
});
