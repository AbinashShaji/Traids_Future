import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  checkAndAcquireContactQuota,
  evaluateSpamSignals,
  extractClientIp,
  hashIdentifier,
  readRateLimitConfig,
  releaseContactDedupLock,
  resetFallbackProtectionStateForTests,
} from "../src/lib/contact-protection.ts";

const UPSTASH_TEST_ENV = {
  UPSTASH_REDIS_REST_URL: "https://mock-redis.upstash.io",
  UPSTASH_REDIS_REST_TOKEN: "mock_token_secret",
  RATE_LIMIT_SALT: "test-salt-123",
  CONTACT_RATE_LIMIT_MAX_10M: "3",
  CONTACT_RATE_LIMIT_MAX_24H: "10",
  CONTACT_RATE_LIMIT_GLOBAL_24H: "80",
};

function makeHeaders(map) {
  return {
    get(name) {
      return map[name.toLowerCase()] ?? null;
    },
  };
}

test("extractClientIp: extracts valid IPs and rejects spoofed junk", () => {
  assert.equal(
    extractClientIp(makeHeaders({ "x-forwarded-for": "203.0.113.10, 10.0.0.1" })),
    "203.0.113.10"
  );
  assert.equal(
    extractClientIp(makeHeaders({ "cf-connecting-ip": "2001:db8::1" })),
    "2001:db8::1"
  );
  assert.equal(
    extractClientIp(makeHeaders({ "x-real-ip": "198.51.100.4" })),
    "198.51.100.4"
  );
  assert.equal(
    extractClientIp(makeHeaders({ "x-forwarded-for": "evil<script>;DROP TABLE" })),
    "unknown"
  );
  assert.equal(extractClientIp(makeHeaders({})), "unknown");
});

test("hashIdentifier: deterministic salted SHA-256 without exposing raw IP", () => {
  const ip = "203.0.113.55";
  const a = hashIdentifier(ip, "salt-a");
  const b = hashIdentifier(ip, "salt-a");
  const c = hashIdentifier(ip, "salt-b");
  assert.equal(a, b);
  assert.notEqual(a, c);
  assert.ok(!a.includes(ip));
  assert.equal(a.length, 32);
});

test("evaluateSpamSignals: detects honeypot, too-fast submit, and URL floods", () => {
  assert.deepEqual(
    evaluateSpamSignals({ honeypot: "https://spam.example", formRenderedAt: 1000, nowMs: 10000 }),
    { isSpam: true, reason: "honeypot" }
  );
  assert.deepEqual(
    evaluateSpamSignals({ honeypot: "", formRenderedAt: 10000, nowMs: 10800 }),
    { isSpam: true, reason: "too_fast" }
  );
  assert.deepEqual(
    evaluateSpamSignals({
      honeypot: "",
      formRenderedAt: 10000,
      nowMs: 15000,
      message: "Check https://a.com https://b.com https://c.com https://d.com https://e.com",
    }),
    { isSpam: true, reason: "url_flood" }
  );
  assert.deepEqual(
    evaluateSpamSignals({
      honeypot: "",
      formRenderedAt: 10000,
      nowMs: 15000,
      message: "Here is our current site: https://example.com",
    }),
    { isSpam: false }
  );
});

test("checkAndAcquireContactQuota: enforces persistent Upstash pipeline atomically", async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return new Response(
      JSON.stringify([
        { result: "OK" },
        { result: 1 },
        { result: 1 },
        { result: 1 },
        { result: 1 },
        { result: 1 },
        { result: 1 },
      ]),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };

  const decision = await checkAndAcquireContactQuota({
    ip: "203.0.113.10",
    dedupKey: "idem:abc-123",
    env: UPSTASH_TEST_ENV,
    fetchFn: mockFetch,
  });

  assert.equal(decision.allowed, true);
  assert.equal(decision.mode, "persistent");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://mock-redis.upstash.io/pipeline");
  assert.equal(calls[0].body[0][0], "SET");
  assert.equal(calls[0].body[0][5], "NX");
  assert.ok(!JSON.stringify(calls[0].body).includes("203.0.113.10"));
});

test("checkAndAcquireContactQuota: blocks duplicate and rate-limited requests (releasing lock on cap)", async () => {
  const dupDecision = await checkAndAcquireContactQuota({
    ip: "203.0.113.10",
    dedupKey: "idem:dup-1",
    env: UPSTASH_TEST_ENV,
    fetchFn: async () =>
      new Response(
        JSON.stringify([
          { result: null },
          { result: 2 },
          { result: 0 },
          { result: 2 },
          { result: 0 },
          { result: 2 },
          { result: 0 },
        ]),
        { status: 200 }
      ),
  });
  assert.deepEqual(dupDecision, {
    allowed: false,
    reason: "duplicate",
    mode: "persistent",
  });

  const releasedCommands = [];
  const rateDecision = await checkAndAcquireContactQuota({
    ip: "203.0.113.10",
    dedupKey: "idem:cap-1",
    env: UPSTASH_TEST_ENV,
    fetchFn: async (_url, init) => {
      const cmds = JSON.parse(init.body);
      if (cmds.length === 1 && cmds[0][0] === "DEL") {
        releasedCommands.push(cmds[0]);
        return new Response(JSON.stringify([{ result: 1 }]), { status: 200 });
      }
      return new Response(
        JSON.stringify([
          { result: "OK" },
          { result: 4 },
          { result: 0 },
          { result: 4 },
          { result: 0 },
          { result: 12 },
          { result: 0 },
        ]),
        { status: 200 }
      );
    },
  });
  assert.deepEqual(rateDecision, {
    allowed: false,
    reason: "rate_limited",
    mode: "persistent",
  });
  assert.equal(releasedCommands.length, 1);
  assert.equal(releasedCommands[0][0], "DEL");
});

test("checkAndAcquireContactQuota: respects REQUIRE_PERSISTENT_RATE_LIMIT fail-closed mode", async () => {
  const decision = await checkAndAcquireContactQuota({
    ip: "203.0.113.10",
    dedupKey: "idem:strict-1",
    env: { REQUIRE_PERSISTENT_RATE_LIMIT: "true" },
  });
  assert.deepEqual(decision, {
    allowed: false,
    reason: "store_unavailable",
    mode: "persistent",
  });
});

test("checkAndAcquireContactQuota & releaseContactDedupLock: fallback works cleanly in test env", async () => {
  resetFallbackProtectionStateForTests();
  const baseEnv = { NODE_ENV: "test", CONTACT_RATE_LIMIT_MAX_10M: "2" };

  const first = await checkAndAcquireContactQuota({
    ip: "198.51.100.2",
    dedupKey: "idem:fb-1",
    env: baseEnv,
    nowMs: 1_000,
  });
  assert.equal(first.allowed, true);
  assert.equal(first.mode, "fallback");

  const dup = await checkAndAcquireContactQuota({
    ip: "198.51.100.2",
    dedupKey: "idem:fb-1",
    env: baseEnv,
    nowMs: 2_000,
  });
  assert.equal(dup.allowed, false);
  assert.equal(dup.reason, "duplicate");

  if (first.allowed) {
    await releaseContactDedupLock({ dedupKey: first.dedupKey, mode: first.mode });
  }

  const retry = await checkAndAcquireContactQuota({
    ip: "198.51.100.2",
    dedupKey: "idem:fb-1",
    env: baseEnv,
    nowMs: 3_000,
  });
  assert.equal(retry.allowed, true);

  const overBurst = await checkAndAcquireContactQuota({
    ip: "198.51.100.2",
    dedupKey: "idem:fb-2",
    env: baseEnv,
    nowMs: 4_000,
  });
  assert.equal(overBurst.allowed, false);
  assert.equal(overBurst.reason, "rate_limited");
});

test("contact protection hygiene: zero Upstash secrets or honeypot labels in client UI", () => {
  const cfg = readRateLimitConfig(UPSTASH_TEST_ENV);
  assert.equal(cfg.maxPer10m, 3);
  assert.equal(cfg.maxGlobal24h, 80);

  const pageSrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/contact/contact-page-content.tsx"),
    "utf8"
  );
  assert.ok(!/UPSTASH|REDIS|RATE_LIMIT_SALT/i.test(pageSrc));
  assert.ok(!/honeypot/i.test(pageSrc));
  assert.ok(pageSrc.includes('id="contact-website"'));
  assert.ok(pageSrc.includes("tabIndex={-1}"));
});
