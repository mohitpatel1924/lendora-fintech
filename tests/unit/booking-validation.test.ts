import { describe, expect, it } from "vitest";
import { bookingSchema } from "@/lib/validations/booking";

const validBooking = {
  fullName: "Demo User",
  email: "demo@example.com",
  phone: "9876543210",
  businessName: "Demo Retail Store",
  businessType: "Retail Shop",
  city: "Vadodara",
  businessDuration: "2 to 5 years",
  monthlyRevenue: "₹50,000 - ₹1,00,000",
  loanProduct: "working-capital",
  loanAmount: 250000,
  tenure: 24,
  purpose: "Purchase additional inventory for business expansion.",
  consent: true,
};

describe("Booking Validation", () => {
  it("accepts a valid booking", () => {
    expect(bookingSchema.safeParse(validBooking).success).toBe(true);
  });

  it.each([
    ["empty name", { fullName: "" }],
    ["invalid email", { email: "invalid-email" }],
    ["invalid phone", { phone: "12345" }],
    ["empty business name", { businessName: "" }],
    ["invalid business type", { businessType: "Unknown" }],
    ["empty city", { city: "" }],
    ["invalid business duration", { businessDuration: "Unknown" }],
    ["invalid monthly revenue", { monthlyRevenue: "Unknown" }],
    ["invalid loan product", { loanProduct: "invalid-product" }],
    ["amount below minimum", { loanAmount: 5000 }],
    ["amount above maximum", { loanAmount: 2000000 }],
    ["negative amount", { loanAmount: -100000 }],
    ["decimal amount", { loanAmount: 250000.50 }],
    ["invalid tenure", { tenure: 100 }],
    ["short purpose", { purpose: "Loan" }],
    ["missing consent", { consent: false }],
  ])("rejects %s", (_, changes) => {
    const result = bookingSchema.safeParse({
      ...validBooking,
      ...changes,
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty request", () => {
    expect(bookingSchema.safeParse({}).success).toBe(false);
  });

  it("accepts the minimum loan amount", () => {
    const result = bookingSchema.safeParse({
      ...validBooking,
      loanAmount: 10000,
    });

    expect(result.success).toBe(true);
  });

  it("accepts the maximum loan amount", () => {
    const result = bookingSchema.safeParse({
      ...validBooking,
      loanAmount: 1000000,
    });

    expect(result.success).toBe(true);
  });
});