import { createHash, randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const maxBytes = 16 * 1024;
const windowMs = 10 * 60 * 1000;
const limit = 5;

// Keep exact timestamps because weighted window estimates can admit a sixth attempt.
const slidingWindow = `
local clock = redis.call("TIME")
local now = clock[1] * 1000 + math.floor(clock[2] / 1000)
local window = tonumber(ARGV[1])
local maximum = tonumber(ARGV[2])
local key = KEYS[1]
redis.call("ZREMRANGEBYSCORE", key, "-inf", now - window)
local count = redis.call("ZCARD", key)
local allowed = 0
if count < maximum and ARGV[3] ~= "" then
  redis.call("ZADD", key, now, ARGV[3])
  redis.call("PEXPIRE", key, window)
  count = count + 1
  allowed = 1
end
local oldest = redis.call("ZRANGE", key, 0, 0, "WITHSCORES")
return {allowed, maximum - count, (tonumber(oldest[2]) or now) + window}
`;

function createLimiter(redis: Redis) {
  async function check(key: string, member: string) {
    const result = await redis.eval(slidingWindow, [key], [windowMs, limit, member]);
    if (!Array.isArray(result) || result.length !== 3 ||
        !result.every(Number.isSafeInteger) || ![0, 1].includes(result[0])) {
      throw new Error("Invalid limiter response");
    }
    const [allowed, remaining, reset] = result;
    return { success: allowed === 1, remaining, reset, limit, pending: Promise.resolve() };
  }

  return new Ratelimit({
    redis,
    prefix: `lendora:${process.env.VERCEL_ENV ?? "local"}:booking-window`,
    timeout: 2500,
    ephemeralCache: false,
    limiter: () => ({
      limit: (_, key) => check(key, randomUUID()),
      getRemaining: (_, key) => check(key, ""),
      resetTokens: async (_, key) => { await redis.del(key); },
    }),
  });
}

let limiter: Ratelimit | undefined;

let client: Redis | undefined;

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const vercel = process.env.VERCEL === "1";
  if (!vercel && process.env.NODE_ENV !== "production" && !url && !token) return null;

  if (!url || !token || new URL(url).protocol !== "https:") {
    throw new Error("Rate limiter unavailable");
  }

  client ??= new Redis({ url, token, retry: false, signal: () => AbortSignal.timeout(2500) });
  return client;
}

export async function reserveConfirmation(email: string) {
  const redis = getRedis();
  if (!redis) return true;
  const recipient = createHash("sha256").update(email.trim().toLowerCase()).digest("hex");
  const key = `lendora:${process.env.VERCEL_ENV ?? "local"}:confirmation:${recipient}`;
  return (await redis.set(key, "1", { nx: true, px: windowMs })) === "OK";
}

export async function bookingRetryAfter(headers: Headers) {
  const redis = getRedis();
  if (!redis) return 0;
  const ip = process.env.VERCEL === "1" ? headers.get("x-vercel-forwarded-for")?.trim() : "127.0.0.1";
  if (!ip || !isIP(ip)) throw new Error("Missing trusted IP");
  const address = isIP(ip) === 6 ? new URL(`http://[${ip}]`).hostname : ip;
  const identity = createHash("sha256").update(address).digest("hex");
  limiter ??= createLimiter(redis);
  const result = await limiter.limit(identity);
  if (result.reason === "timeout") throw new Error("Rate limiter timed out");
  return result.success ? 0 : Math.max(1, Math.ceil((result.reset - Date.now()) / 1000));
}

export class BodyTooLarge extends Error {}

export async function readBooking(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > maxBytes) throw new BodyTooLarge();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const bytes = new Uint8Array(maxBytes);
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > maxBytes) {
      void reader.cancel().catch(() => {});
      throw new BodyTooLarge();
    }
    bytes.set(value, size);
    size += value.length;
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)));
}
