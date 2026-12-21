import { getPrisma } from "@/lib/db/prisma";
import { generateReferenceId } from "@/lib/server/reference";
import { sendBookingConfirmation } from "./email.service";
import type { BookingFormValues } from "@/lib/validations/booking";

export async function createBooking(data: BookingFormValues) {
  const prisma = getPrisma();

  const booking = await prisma.booking.create({
    data: {
      referenceId: generateReferenceId(),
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
  });

  const emailSent = await sendBookingConfirmation({
    email: booking.email,
    fullName: booking.fullName,
    referenceId: booking.referenceId,
    submittedAt: booking.createdAt,
  });

  if (emailSent) {
    try {
      await prisma.booking.update({
        where: {
          id: booking.id,
        },
        data: {
          emailSentAt: new Date(),
        },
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
  };
}