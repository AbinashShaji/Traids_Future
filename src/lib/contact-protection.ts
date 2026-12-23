/**
 * FILE: src/lib/contact-protection.ts
 *
 * Server-only spam, duplicate, and persistent cross-instance rate-limit
 * protection for the Triads Future contact form (zero extra npm dependencies).
 *
 * Primary persistent store (cross-instance / serverless-safe):
 * - Upstash Redis REST API via HTTPS `fetch` pipeline:
 *     UPSTASH_REDIS_REST_URL
 *     UPSTASH_REDIS_REST_TOKEN
 *
 * Optional tuning env vars:
 * - RATE_LIMIT_SALT (recommended random secret for hashing client IPs)
 * - CONTACT_RATE_LIMIT_MAX_10M (default: 3 submissions / 10 min per IP)
 * - CONTACT_RATE_LIMIT_MAX_24H (default: 10 submissions / 24h per IP)
 * - CONTACT_RATE_LIMIT_GLOBAL_24H (default: 80 submissions / 24h total)
 * - REQUIRE_PERSISTENT_RATE_LIMIT ("true" to fail closed when Redis is unset)
 */

import { createHash } from "node:crypto";

const TEN_MINUTES_SEC = 600;
const DAY_SEC = 86_400;
const DEDUP_TTL_SEC = 120;
const MIN_HUMAN_SUBMIT_MS = 1_500;
const MAX_URLS_IN_MESSAGE = 4;

const DEFAULT_MAX_10M = 3;
const DEFAULT_MAX_24H = 10;
const DEFAULT_GLOBAL_24H = 80;

const VALID_IP_RE = /^[0-9a-fA-F:.]{3,45}$/;
const URL_MATCH_RE = /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi;

let loggedMissingRedisWarning = false;

export interface RateLimitConfig {
  redisUrl: string;
  redisToken: string;
  salt: string;
  maxPer10m: number;
  maxPer24h: number;
  maxGlobal24h: number;
  requirePersistent: boolean;
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const n = Number.parseInt(raw.trim(), 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export function readRateLimitConfig(
  env: Record<string, string | undefined> = process.env
): RateLimitConfig {
  const redisUrl = (env.UPSTASH_REDIS_REST_URL ?? "").trim().replace(/\/+$/, "");
  const redisToken = (env.UPSTASH_REDIS_REST_TOKEN ?? "").trim();
  const salt =
    (env.RATE_LIMIT_SALT ?? "").trim() ||
    (env.RESEND_API_KEY ?? "").trim() ||
    "triads-future-contact-rl";

  return {
    redisUrl,
    redisToken,
    salt,
    maxPer10m: parsePositiveInt(env.CONTACT_RATE_LIMIT_MAX_10M, DEFAULT_MAX_10M),
    maxPer24h: parsePositiveInt(env.CONTACT_RATE_LIMIT_MAX_24H, DEFAULT_MAX_24H),
    maxGlobal24h: parsePositiveInt(
      env.CONTACT_RATE_LIMIT_GLOBAL_24H,
      DEFAULT_GLOBAL_24H
    ),
    requirePersistent: (env.REQUIRE_PERSISTENT_RATE_LIMIT ?? "").trim() === "true",
  };
}

export function hasPersistentStore(config: RateLimitConfig): boolean {
  return (
    config.redisUrl.startsWith("https://") && config.redisToken.length > 0
  );
}

/**
 * Safely extracts and validates the client IP from incoming request headers.
 * Never returns raw invalid/injected header values.
 */
export function extractClientIp(headerGetter: {
  get(name: string): string | null;
}): string {
  const forwarded = headerGetter.get("x-forwarded-for");
  const candidates = [
    forwarded ? forwarded.split(",")[0]?.trim() : "",
    headerGetter.get("cf-connecting-ip")?.trim() ?? "",
    headerGetter.get("x-real-ip")?.trim() ?? "",
  ];

  for (const candidate of candidates) {
    if (candidate && VALID_IP_RE.test(candidate)) {
      return candidate;
    }
  }
  return "unknown";
}

/**
 * SHA-256 hashes client IPs with a server-side salt so raw IPs are never
 * persisted to Redis or emitted in logs.
 */
export function hashIdentifier(value: string, salt: string): string {
  return createHash("sha256").update(`${salt}:${value}`).digest("hex").slice(0, 32);
}

export type SpamCheckResult =
  | { isSpam: false }
  | { isSpam: true; reason: "honeypot" | "too_fast" | "url_flood" };

export function evaluateSpamSignals(input: {
  honeypot?: string;
  formRenderedAt?: number;
  message?: string;
  nowMs?: number;
}): SpamCheckResult {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { isSpam: true, reason: "honeypot" };
  }

  const nowMs = input.nowMs ?? Date.now();
  if (
    typeof input.formRenderedAt === "number" &&
    Number.isFinite(input.formRenderedAt) &&
    input.formRenderedAt > 0
  ) {
    const elapsed = nowMs - input.formRenderedAt;
    if (elapsed >= 0 && elapsed < MIN_HUMAN_SUBMIT_MS) {
      return { isSpam: true, reason: "too_fast" };
    }
  }

  if (input.message) {
    const urlMatches = input.message.match(URL_MATCH_RE);
    if (urlMatches && urlMatches.length > MAX_URLS_IN_MESSAGE) {
      return { isSpam: true, reason: "url_flood" };
    }
  }

  return { isSpam: false };
}

export type GuardDecision =
  | {
      allowed: true;
      mode: "persistent" | "fallback";
      dedupKey: string;
    }
  | {
      allowed: false;
      reason: "duplicate" | "rate_limited" | "store_unavailable";
      mode: "persistent" | "fallback";
    };

export type FetchLike = (
  input: string | URL,
  init?: RequestInit
) => Promise<Response>;

interface UpstashPipelineEntry {
  result?: unknown;
  error?: string;
}

async function runUpstashPipeline(
  config: RateLimitConfig,
  commands: Array<Array<string | number>>,
  fetchFn: FetchLike
): Promise<UpstashPipelineEntry[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3_500);

  try {
    const res = await fetchFn(`${config.redisUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commands),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`redis_http_${res.status}`);
    }

    const json = (await res.json()) as unknown;
    if (!Array.isArray(json) || json.length !== commands.length) {
      throw new Error("redis_bad_pipeline_response");
    }
    return json as UpstashPipelineEntry[];
  } finally {
    clearTimeout(timeout);
  }
}

// Secondary bounded fallback used ONLY when Upstash Redis is unconfigured
// (local dev/tests or degraded mode when REQUIRE_PERSISTENT_RATE_LIMIT !== "true").
interface FallbackCounter {
  count: number;
  expiresAt: number;
}
const fallbackCounters = new Map<string, FallbackCounter>();
const fallbackDedup = new Map<string, number>();

function pruneFallback(nowMs: number) {
  for (const [k, v] of fallbackCounters) {
    if (v.expiresAt <= nowMs) fallbackCounters.delete(k);
  }
  for (const [k, exp] of fallbackDedup) {
    if (exp <= nowMs) fallbackDedup.delete(k);
  }
}

function incrementFallback(key: string, ttlSec: number, nowMs: number): number {
  const current = fallbackCounters.get(key);
  if (!current || current.expiresAt <= nowMs) {
    fallbackCounters.set(key, { count: 1, expiresAt: nowMs + ttlSec * 1_000 });
    return 1;
  }
  current.count += 1;
  return current.count;
}

export function resetFallbackProtectionStateForTests() {
  fallbackCounters.clear();
  fallbackDedup.clear();
  loggedMissingRedisWarning = false;
}

/**
 * Acquires both the cross-instance duplicate lock and multi-window rate-limit
 * quota atomically before calling Resend.
 */
export async function checkAndAcquireContactQuota(params: {
  ip: string;
  dedupKey: string;
  env?: Record<string, string | undefined>;
  fetchFn?: FetchLike;
  nowMs?: number;
}): Promise<GuardDecision> {
  const env = params.env ?? process.env;
  const config = readRateLimitConfig(env);
  const fetchFn = params.fetchFn ?? fetch;
  const nowMs = params.nowMs ?? Date.now();

  const ipHash = hashIdentifier(params.ip, config.salt);
  const dedupRedisKey = `contact:dedup:${hashIdentifier(params.dedupKey, config.salt)}`;
  const ip10mKey = `contact:rl:ip10m:${ipHash}`;
  const ip24hKey = `contact:rl:ip24h:${ipHash}`;
  const global24hKey = "contact:rl:global24h";

  if (hasPersistentStore(config)) {
    try {
      // Atomic 1-round-trip pipeline:
      // 0: Acquire dedup lock (SET ... EX 120 NX)
      // 1-2: Per-IP 10-minute burst counter + TTL
      // 3-4: Per-IP 24-hour counter + TTL
      // 5-6: Global 24-hour Resend quota breaker + TTL
      const entries = await runUpstashPipeline(
        config,
        [
          ["SET", dedupRedisKey, "1", "EX", DEDUP_TTL_SEC, "NX"],
          ["INCR", ip10mKey],
          ["EXPIRE", ip10mKey, TEN_MINUTES_SEC, "NX"],
          ["INCR", ip24hKey],
          ["EXPIRE", ip24hKey, DAY_SEC, "NX"],
          ["INCR", global24hKey],
          ["EXPIRE", global24hKey, DAY_SEC, "NX"],
        ],
        fetchFn
      );

      for (const entry of entries) {
        if (entry.error) {
          throw new Error("redis_command_error");
        }
      }

      const dedupResult = entries[0]?.result;
      const ip10mCount = Number(entries[1]?.result ?? 0);
      const ip24hCount = Number(entries[3]?.result ?? 0);
      const global24hCount = Number(entries[5]?.result ?? 0);

      if (dedupResult !== "OK") {
        return { allowed: false, reason: "duplicate", mode: "persistent" };
      }

      if (
        ip10mCount > config.maxPer10m ||
        ip24hCount > config.maxPer24h ||
        global24hCount > config.maxGlobal24h
      ) {
        // Release dedup lock so if the window later opens they can retry cleanly.
        await runUpstashPipeline(config, [["DEL", dedupRedisKey]], fetchFn).catch(
          () => undefined
        );
        return { allowed: false, reason: "rate_limited", mode: "persistent" };
      }

      return { allowed: true, mode: "persistent", dedupKey: dedupRedisKey };
    } catch {
      console.error("[contact] Persistent rate-limit store error.");
      if (config.requirePersistent) {
        return { allowed: false, reason: "store_unavailable", mode: "persistent" };
      }
      // Fall through to bounded secondary guard to avoid dropping legit leads during outage
    }
  } else {
    if (config.requirePersistent) {
      return { allowed: false, reason: "store_unavailable", mode: "persistent" };
    }
    if (!loggedMissingRedisWarning && env.NODE_ENV !== "test") {
      loggedMissingRedisWarning = true;
      console.error(
        "[contact] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are not configured; running secondary local fallback only."
      );
    }
  }

  // Secondary bounded fallback (local dev/tests or transient store outage)
  pruneFallback(nowMs);
  const existingDedup = fallbackDedup.get(dedupRedisKey);
  if (existingDedup && existingDedup > nowMs) {
    return { allowed: false, reason: "duplicate", mode: "fallback" };
  }

  const c10m = incrementFallback(ip10mKey, TEN_MINUTES_SEC, nowMs);
  const c24h = incrementFallback(ip24hKey, DAY_SEC, nowMs);
  const cGlobal = incrementFallback(global24hKey, DAY_SEC, nowMs);

  if (
    c10m > config.maxPer10m ||
    c24h > config.maxPer24h ||
    cGlobal > config.maxGlobal24h
  ) {
    return { allowed: false, reason: "rate_limited", mode: "fallback" };
  }

  fallbackDedup.set(dedupRedisKey, nowMs + DEDUP_TTL_SEC * 1_000);
  return { allowed: true, mode: "fallback", dedupKey: dedupRedisKey };
}

/**
 * Releases a duplicate lock when Resend delivery fails so legitimate visitors
 * can retry immediately without waiting for the TTL window.
 */
export async function releaseContactDedupLock(params: {
  dedupKey: string;
  mode: "persistent" | "fallback";
  env?: Record<string, string | undefined>;
  fetchFn?: FetchLike;
}): Promise<void> {
  if (params.mode === "fallback") {
    fallbackDedup.delete(params.dedupKey);
    return;
  }

  const config = readRateLimitConfig(params.env ?? process.env);
  if (!hasPersistentStore(config)) return;

  await runUpstashPipeline(
    config,
    [["DEL", params.dedupKey]],
    params.fetchFn ?? fetch
  ).catch(() => undefined);
}

/**
 * Lightweight persistent/fallback rate limiter for newsletter subscriptions,
 * reusing the same Upstash Redis REST helper and salted IP hashing.
 */
export async function checkNewsletterQuota(params: {
  ip: string;
  env?: Record<string, string | undefined>;
  fetchFn?: FetchLike;
  nowMs?: number;
  maxPer10m?: number;
  maxPer24h?: number;
}): Promise<{ allowed: boolean; mode: "persistent" | "fallback" }> {
  const env = params.env ?? process.env;
  const config = readRateLimitConfig(env);
  const fetchFn = params.fetchFn ?? fetch;
  const nowMs = params.nowMs ?? Date.now();
  const maxPer10m = params.maxPer10m ?? 5;
  const maxPer24h = params.maxPer24h ?? 15;

  const ipHash = hashIdentifier(params.ip, config.salt);
  const ip10mKey = `newsletter:rl:ip10m:${ipHash}`;
  const ip24hKey = `newsletter:rl:ip24h:${ipHash}`;

  if (hasPersistentStore(config)) {
    try {
      const entries = await runUpstashPipeline(
        config,
        [
          ["INCR", ip10mKey],
          ["EXPIRE", ip10mKey, TEN_MINUTES_SEC, "NX"],
          ["INCR", ip24hKey],
          ["EXPIRE", ip24hKey, DAY_SEC, "NX"],
        ],
        fetchFn
      );
      if (entries.some((e) => Boolean(e.error))) {
        throw new Error("redis_command_error");
      }
      const c10m = Number(entries[0]?.result ?? 0);
      const c24h = Number(entries[2]?.result ?? 0);
      return {
        allowed: c10m <= maxPer10m && c24h <= maxPer24h,
        mode: "persistent",
      };
    } catch {
      console.error("[newsletter] Persistent rate-limit store error.");
    }
  }

  pruneFallback(nowMs);
  const c10m = incrementFallback(ip10mKey, TEN_MINUTES_SEC, nowMs);
  const c24h = incrementFallback(ip24hKey, DAY_SEC, nowMs);
  return {
    allowed: c10m <= maxPer10m && c24h <= maxPer24h,
    mode: "fallback",
  };
}
