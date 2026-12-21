import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/bookings/route";
import { readBooking } from "@/lib/server/booking-guard";
import { validBooking } from "./booking-fixture";

const evaluate = vi.hoisted(() => vi.fn());
vi.mock("@upstash/redis", () => ({
  Redis: class { eval = evaluate; },
}));
vi.mock("@/services/server/booking.service", () => ({
  createBooking: vi.fn(async () => ({ duplicate: false })),
}));

beforeEach(() => {
  vi.stubEnv("VERCEL", "1");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example.test");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "mock");
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  evaluate.mockReset();
});

function request(body = JSON.stringify(validBooking), headers = {}) {
  return new Request("https://example.test/api/bookings", {
    method: "POST",
    body,
    headers: {
      "content-type": "application/json",
      "idempotency-key": crypto.randomUUID(),
      "x-vercel-forwarded-for": "192.0.2.1",
      ...headers,
    },
  });
}

it("accepts exactly 16 KiB and rejects larger declared or chunked bodies", async () => {
  const exact = JSON.stringify("a".repeat(16382));
  await expect(readBooking(request(exact))).resolves.toHaveLength(16382);
  expect((await POST(request("{}", { "content-length": "16385" }))).status).toBe(413);
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(16382));
      controller.enqueue(new TextEncoder().encode("₹"));
      controller.close();
    },
  });
  const streamed = new Request(request(), { body: stream, duplex: "half" } as RequestInit);
  expect((await POST(streamed)).status).toBe(413);
  expect(evaluate).not.toHaveBeenCalled();
});

it("counts only validated requests, scopes by trusted IP and rounds Retry-After up", async () => {
  expect((await POST(request("{}"))).status).toBe(400);
  expect((await POST(request(undefined, { "idempotency-key": "" }))).status).toBe(400);
  expect(evaluate).not.toHaveBeenCalled();

  vi.useFakeTimers();
  const counts = new Map<string, number>();
  evaluate.mockImplementation(async (_, [key], [windowMs, max]) => {
    const count = (counts.get(key) ?? 0) + 1;
    counts.set(key, count);
    return [Number(count <= max), Math.max(0, max - count), Date.now() + windowMs - 1234];
  });
  const responses = await Promise.all(Array.from({ length: 5 }, () => POST(request())));
  expect(responses.map((r) => r.status)).toEqual([201, 201, 201, 201, 201]);
  const blocked = await POST(request(undefined, { "x-forwarded-for": "192.0.2.2" }));
  expect(blocked.status).toBe(429);
  expect(blocked.headers.get("retry-after")).toBe("599");
  expect((await POST(request(undefined, { "x-vercel-forwarded-for": "192.0.2.2" }))).status).toBe(201);
  expect(evaluate.mock.calls[0][1][0]).not.toContain("192.0.2.1");
});

it("fails closed on missing IP, Redis errors and SDK timeouts", async () => {
  expect((await POST(request(undefined, { "x-vercel-forwarded-for": "" }))).status).toBe(503);
  evaluate.mockRejectedValueOnce(new Error());
  expect((await POST(request())).status).toBe(503);
  vi.useFakeTimers();
  evaluate.mockReturnValueOnce(new Promise(() => {}));
  const response = POST(request());
  await vi.advanceTimersByTimeAsync(2600);
  expect((await response).status).toBe(503);
});

it("permits missing Redis only outside production and Vercel", async () => {
  vi.stubEnv("VERCEL", "");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
  expect((await POST(request())).status).toBe(201);
  vi.stubEnv("NODE_ENV", "production");
  expect((await POST(request())).status).toBe(503);
});

it("keeps internal database failures out of the response and logs", async () => {
  const { createBooking } = await import("@/services/server/booking.service");
  evaluate.mockResolvedValueOnce([1, 4, Date.now() + 600000]);
  vi.mocked(createBooking).mockRejectedValueOnce(new Error("private test detail"));
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    const response = await POST(request());
    expect(response.status).toBe(500);
    expect(await response.text()).not.toContain("private test detail");
    expect(log).toHaveBeenCalledExactlyOnceWith("Booking creation failed");
  } finally {
    log.mockRestore();
  }
});
