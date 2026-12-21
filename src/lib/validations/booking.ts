import { z } from "zod";

import {
  businessTypes,
  businessDurations,
  revenueRanges,
  loanTenures,
  bookingLimits,
} from "@/config/booking";

const textField = z.string().refine(
  (value) => !value.includes("\0"),
  "Invalid character"
);

export const personalDetailsSchema = z.object({
  fullName: textField
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name is too long")
    .regex(
      /^[\p{L}\p{M}\s.'-]+$/u,
      "Please enter a valid name"
    ),

  email: textField
    .trim()
    .email("Please enter a valid email address")
    .max(254),

  phone: textField
    .trim()
    .regex(
      /^[6-9]\d{9}$/,
      "Please enter a valid 10-digit mobile number"
    ),
});

export const businessDetailsSchema = z.object({
  businessName: textField
    .trim()
    .min(2, "Please enter your business name")
    .max(100, "Business name is too long"),

  businessType: z.enum(businessTypes, {
    error: "Please select your business type",
  }),

  city: textField
    .trim()
    .min(2, "Please enter your city")
    .max(80, "City name is too long"),

  businessDuration: z.enum(businessDurations, {
    error: "Please select your business duration",
  }),

  monthlyRevenue: z.enum(revenueRanges, {
    error: "Please select your monthly revenue",
  }),
});

export const financingDetailsSchema = z.object({
  loanProduct: z.enum(
    [
      "working-capital",
      "business-expansion",
      "equipment-finance",
    ],
    {
      error: "Please select a loan product",
    }
  ),

  loanAmount: z
    .number()
    .int("Please enter a whole amount")
    .min(
      bookingLimits.minAmount,
      "Minimum enquiry amount is ₹10,000"
    )
    .max(
      bookingLimits.maxAmount,
      "Maximum enquiry amount is ₹10,00,000"
    ),

  tenure: z.number().refine(
    (value) => loanTenures.some(
      (tenure) => tenure === value
    ),
    "Please select a valid repayment duration"
  ),

  purpose: textField
    .trim()
    .min(10, "Please describe your financing purpose")
    .max(500, "Maximum 500 characters allowed"),

  consent: z.boolean().refine(
    (value) => value,
    "Please accept the terms before continuing"
  ),
});

export const bookingSchema = personalDetailsSchema
  .merge(businessDetailsSchema)
  .merge(financingDetailsSchema)
  .extend({ website: z.literal("").optional() });

export type BookingFormValues = z.infer<
  typeof bookingSchema
>;