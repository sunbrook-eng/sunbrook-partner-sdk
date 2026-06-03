import { describe, expect, it } from "vitest";
import { StrictValidationProfile } from "../src/strictProfileBuilder.js";

describe("StrictValidationProfile prototype", () => {
  it("builds immutable rule configs from presets with overrides", () => {
    const base = StrictValidationProfile.fromPreset("strict");
    const custom = base.withRule("cttTotals", "warn");
    expect(base.toConfig().cttTotals).toBe("error");
    expect(custom.toConfig().cttTotals).toBe("warn");
    expect(custom.toConfig().calendarDates).toBe("error");
  });
});
