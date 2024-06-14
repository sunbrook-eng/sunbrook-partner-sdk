export interface BurstLimiterConfig {
  readonly sustainedRpm: number;
  readonly burstCap: number;
}

export interface AcquireResult {
  readonly allowed: boolean;
  readonly remainingTokens: number;
  readonly retryAfterMs: number;
}

export interface RateLimitSnapshot {
  readonly limit?: number;
  readonly remaining?: number;
  readonly resetEpochSeconds?: number;
}

export class BurstLimiter {
  private tokens: number;
  private lastRefillMs: number;
  private readonly refillPerMs: number;
  private readonly burstCap: number;

  constructor(config: BurstLimiterConfig, nowMs: number = Date.now()) {
    if (config.sustainedRpm <= 0 || config.burstCap <= 0) {
      throw new RangeError("sustainedRpm and burstCap must be positive");
    }
    this.burstCap = config.burstCap;
    this.tokens = config.burstCap;
    this.lastRefillMs = nowMs;
    this.refillPerMs = config.sustainedRpm / 60_000;
  }

  tryAcquire(cost = 1, nowMs: number = Date.now()): AcquireResult {
    if (cost <= 0) {
      return { allowed: true, remainingTokens: Math.floor(this.tokens), retryAfterMs: 0 };
    }
    const elapsed = Math.max(0, nowMs - this.lastRefillMs);
    if (elapsed > 0) {
      this.tokens = Math.min(this.burstCap, this.tokens + elapsed * this.refillPerMs);
      this.lastRefillMs = nowMs;
    }
    if (this.tokens >= cost) {
      this.tokens -= cost;
      return { allowed: true, remainingTokens: Math.floor(this.tokens), retryAfterMs: 0 };
    }
    const deficit = cost - this.tokens;
    const retryAfterMs = Math.ceil(deficit / this.refillPerMs);
    return { allowed: false, remainingTokens: 0, retryAfterMs };
  }
}

export function parseRateLimitHeaders(headers: Record<string, string | undefined>): RateLimitSnapshot {
  const toInt = (val: string | undefined): number | undefined => {
    if (!val || !/^\d+$/.test(val.trim())) return undefined;
    const n = Number.parseInt(val.trim(), 10);
    return Number.isSafeInteger(n) ? n : undefined;
  };
  const lowered: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(headers)) lowered[k.toLowerCase()] = v;
  return {
    limit: toInt(lowered["x-sunbrook-ratelimit-limit"]),
    remaining: toInt(lowered["x-sunbrook-ratelimit-remaining"]),
    resetEpochSeconds: toInt(lowered["x-sunbrook-ratelimit-reset"]),
  };
}
