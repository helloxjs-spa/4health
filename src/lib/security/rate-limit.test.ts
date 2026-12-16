import { describe, expect, it } from "vitest";

import { clientIp, createMemoryRateLimiter } from "./rate-limit";

describe("createMemoryRateLimiter", () => {
  it("allows up to the limit per key and window, then blocks until it resets", async () => {
    let time = 0;
    const limiter = createMemoryRateLimiter({ limit: 2, periodMs: 1000 }, () => time);
    const hit = async (key: string) => (await limiter.limit({ key })).success;

    expect([await hit("a"), await hit("a"), await hit("a")]).toEqual([true, true, false]);
    expect(await hit("b")).toBe(true);
    time = 1000;
    expect(await hit("a")).toBe(true);
  });
});

describe("clientIp", () => {
  it("prefers Cloudflare's connecting IP", () => {
    const headers = new Headers({ "cf-connecting-ip": "203.0.113.7", "x-forwarded-for": "198.51.100.1" });
    expect(clientIp(headers)).toBe("203.0.113.7");
  });

  it("falls back to the first forwarded address, or null", () => {
    expect(clientIp(new Headers({ "x-forwarded-for": "198.51.100.1, 10.0.0.1" }))).toBe("198.51.100.1");
    expect(clientIp(new Headers())).toBeNull();
  });
});
