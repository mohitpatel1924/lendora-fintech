import { expect, it, vi } from "vitest";
import { sendBookingConfirmation } from "@/services/server/email.service";
import { createBooking } from "@/services/server/booking.service";
import type { BookingFormValues } from "@/lib/validations/booking";

const { reserve, send, findUnique, create, update } = vi.hoisted(() => ({
  reserve: vi.fn(), send: vi.fn(), findUnique: vi.fn(), create: vi.fn(), update: vi.fn(),
}));

vi.mock("@upstash/redis", () => ({
  Redis: class { set = reserve; },
}));

vi.mock("@/lib/db/prisma", () => ({
  getPrisma: () => ({ booking: { findUnique, create, update } }),
}));
vi.mock("resend", () => ({
  Resend: class { emails = { send }; },
}));

it("sends one confirmation for a racing insert and a later replay", async () => {
  vi.stubEnv("RESEND_API_KEY", "mock");
  vi.stubEnv("EMAIL_FROM", "demo@example.test");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example.test");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "mock");
  reserve.mockResolvedValueOnce("OK").mockResolvedValueOnce(null);
  try {
    const data = { email: "demo@example.test", fullName: "Demo User" } as BookingFormValues;
    const row = { ...data, id: "demo", referenceId: "LND-DEMO", createdAt: new Date() };
    findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    create.mockImplementationOnce(async ({ data }) => {
      findUnique.mockResolvedValue({ ...row, requestFingerprint: data.requestFingerprint });
      return row;
    }).mockRejectedValueOnce({ code: "P2002" });
    send.mockResolvedValue({ data: { id: "mock" } });
    const submit = () => createBooking(data, "same-key");
    await Promise.all([submit(), submit()]);
    await submit();
    expect(reserve).toHaveBeenCalledTimes(1);
    const second = await sendBookingConfirmation({
      email: data.email.toUpperCase(),
      fullName: data.fullName,
      referenceId: "LND-SECOND",
      submittedAt: new Date(),
    });
    expect(second).toBe(false);
    expect(reserve.mock.calls[1][0]).toBe(reserve.mock.calls[0][0]);
    expect(reserve.mock.calls[0][2]).toEqual({ nx: true, px: 600000 });
    expect(send).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ to: data.email }),
      { idempotencyKey: "booking-confirmation/LND-DEMO" }
    );
    expect(update).toHaveBeenCalledTimes(1);
  } finally {
    vi.unstubAllEnvs();
  }
});
