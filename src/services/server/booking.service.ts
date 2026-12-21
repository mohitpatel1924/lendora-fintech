import { getPrisma } from "@/lib/db/prisma";
import { generateReferenceId } from "@/lib/server/reference";
import {
  createBookingFingerprint,
  IdempotencyConflictError,
} from "@/lib/server/idempotency";
import { sendBookingConfirmation } from "./email.service";
import type { BookingFormValues } from "@/lib/validations/booking";

export async function createBooking(
  data: BookingFormValues,
  idempotencyKey: string
) {
  const prisma = getPrisma();
  const fingerprint = createBookingFingerprint(data);

  async function findExistingBooking() {
    const existing = await prisma.booking.findUnique({
      where: { idempotencyKey },
      select: {
        referenceId: true,
        requestFingerprint: true,
        status: true,
        createdAt: true,
        emailSentAt: true,
      },
    });

    if (!existing) return null;

    if (existing.requestFingerprint !== fingerprint) {
      throw new IdempotencyConflictError();
    }

    return {
      referenceId: existing.referenceId,
      status: existing.status,
      submittedAt: existing.createdAt.toISOString(),
      emailSent: Boolean(existing.emailSentAt),
      duplicate: true,
    };
  }

  const existing = await findExistingBooking();

  if (existing) return existing;

  const booking = await prisma.booking.create({
    data: {
      referenceId: generateReferenceId(),
      idempotencyKey,
      requestFingerprint: fingerprint,
      fullName: data.fullName,
      email: data.email.toLowerCase(),
      phone: data.phone,
      businessName: data.businessName,
      businessType: data.businessType,
      city: data.city,
      businessDuration: data.businessDuration,
      monthlyRevenue: data.monthlyRevenue,
      loanProduct: data.loanProduct,
      loanAmount: data.loanAmount,
      tenure: data.tenure,
      purpose: data.purpose,
      consent: data.consent,
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      referenceId: true,
      status: true,
      createdAt: true,
    },
  }).catch(async (error: unknown) => {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      const existing = await findExistingBooking();

      if (existing) return existing;
    }

    throw error;
  });

  if ("duplicate" in booking) {
    return booking;
  }

  const emailSent = await sendBookingConfirmation({
    email: booking.email,
    fullName: booking.fullName,
    referenceId: booking.referenceId,
    submittedAt: booking.createdAt,
  });

  if (emailSent) {
    try {
      await prisma.booking.update({
        where: { id: booking.id },
        data: { emailSentAt: new Date() },
      });
    } catch {
      console.error("Email tracking update failed");
    }
  }

  return {
    referenceId: booking.referenceId,
    status: booking.status,
    submittedAt: booking.createdAt.toISOString(),
    emailSent,
    duplicate: false,
  };
}