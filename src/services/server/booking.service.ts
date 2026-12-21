import { getPrisma } from "@/lib/db/prisma";
import { generateReferenceId } from "@/lib/server/reference";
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
      referenceId: true,
      status: true,
      createdAt: true,
    },
  });

  return {
    referenceId: booking.referenceId,
    status: booking.status,
    submittedAt: booking.createdAt.toISOString(),
  };
}
