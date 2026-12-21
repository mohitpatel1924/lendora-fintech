import type {
  BookingFormValues,
} from "@/lib/validations/booking";

export type { BookingFormValues };

export type BookingStep = 1 | 2 | 3;

export type BookingField = keyof BookingFormValues;

export interface BookingResponse {
  success: boolean;
  message: string;
 data?: {
  referenceId: string;
  status: string;
  submittedAt: string;
  emailSent: boolean;
  duplicate: boolean;
};
}

export interface BookingError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

export const stepFields: Record<
  BookingStep,
  BookingField[]
> = {
  1: [
    "fullName",
    "email",
    "phone",
  ],
  2: [
    "businessName",
    "businessType",
    "city",
    "businessDuration",
    "monthlyRevenue",
  ],
  3: [
    "loanProduct",
    "loanAmount",
    "tenure",
    "purpose",
    "consent",
  ],
};