"use client";

import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { submitBooking } from "@/services/booking.service";
import type { BookingError } from "@/types/booking";

export function getBookingError(error: unknown): string {
  if (isAxiosError<BookingError>(error)) {
    if (error.code === "ECONNABORTED") {
      return "The request timed out. Your enquiry may have been received.";
    }

    if (!error.response) {
      return "Unable to confirm submission. Please check your connection.";
    }

    return (
      error.response.data?.message ||
      "Unable to submit your enquiry."
    );
  }

  return "Something went wrong. Please try again later.";
}

export function useBooking() {
  return useMutation({
    mutationKey: ["submit-booking"],
    mutationFn: submitBooking,
    retry: false,
  });
}