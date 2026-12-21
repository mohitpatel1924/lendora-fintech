import { createHash } from "node:crypto";
import type { BookingFormValues } from "@/lib/validations/booking";

export function createBookingFingerprint(data: BookingFormValues) {
  const normalized = {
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
  };

  return createHash("sha256")
    .update(JSON.stringify(normalized))
    .digest("hex");
}

export class IdempotencyConflictError extends Error {
  constructor() {
    super("This submission key has already been used with different details.");
    this.name = "IdempotencyConflictError";
  }
}