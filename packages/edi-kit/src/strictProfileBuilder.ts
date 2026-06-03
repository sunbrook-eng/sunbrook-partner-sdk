export type StrictRuleMode = "off" | "warn" | "error";

export interface StrictValidationRules {
  readonly cttTotals: StrictRuleMode;
  readonly calendarDates: StrictRuleMode;
  readonly gtin14: StrictRuleMode;
  readonly hlOrder: StrictRuleMode;
}

const PRESETS: Record<"lenient" | "standard" | "strict", StrictValidationRules> = {
  lenient: { cttTotals: "off", calendarDates: "warn", gtin14: "off", hlOrder: "warn" },
  standard: { cttTotals: "warn", calendarDates: "warn", gtin14: "warn", hlOrder: "error" },
  strict: { cttTotals: "error", calendarDates: "error", gtin14: "error", hlOrder: "error" },
};

export class StrictValidationProfile {
  private readonly rules: StrictValidationRules;

  private constructor(rules: StrictValidationRules) {
    this.rules = rules;
  }

  static fromPreset(name: "lenient" | "standard" | "strict"): StrictValidationProfile {
    return new StrictValidationProfile({ ...PRESETS[name] });
  }

  withRule<K extends keyof StrictValidationRules>(rule: K, mode: StrictRuleMode): StrictValidationProfile {
    return new StrictValidationProfile({ ...this.rules, [rule]: mode });
  }

  toConfig(): StrictValidationRules {
    return { ...this.rules };
  }
}
