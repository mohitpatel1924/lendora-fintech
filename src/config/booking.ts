export const bookingSteps = [
  {
    id: 1,
    title: "Personal Details",
    description: "Tell us about yourself",
  },
  {
    id: 2,
    title: "Business Details",
    description: "Share your business information",
  },
  {
    id: 3,
    title: "Financing Details",
    description: "Review your financing requirements",
  },
] as const;

export const businessTypes = [
  "Retail Shop",
  "Grocery Store",
  "Wholesale Business",
  "Manufacturing",
  "Food and Restaurant",
  "Service Business",
  "Online Business",
  "Other",
] as const;

export const businessDurations = [
  "Less than 1 year",
  "1 to 2 years",
  "2 to 5 years",
  "More than 5 years",
] as const;

export const revenueRanges = [
  "Below ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹5,00,000",
  "Above ₹5,00,000",
] as const;

export const loanTenures = [
  6,
  12,
  18,
  24,
  36,
  48,
  60,
] as const;

export const bookingLimits = {
  minAmount: 10000,
  maxAmount: 1000000,
  defaultAmount: 100000,
  defaultTenure: 12,
} as const;