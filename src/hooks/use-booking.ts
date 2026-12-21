"use client";

import { useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { submitBooking } from "@/services/booking.service";
import type { BookingError } from "@/types/booking";
import type { BookingFormValues } from "@/lib/validations/booking";

export function getBookingError(error: unknown): string {
  if (isAxiosError<BookingError>(error)) {
    if (error.code === "ECONNABORTED") {
      return "The request timed out. Retry with the same details to recover your enquiry.";
    }

    if (!error.response) {
      return "Unable to confirm submission. Please check your connection and retry.";
    }

    return (
      error.response.data?.message ||
      "Unable to submit your enquiry."
    );
  }

  return "Something went wrong. Please try again later.";
}

export function useBooking() {
  const submission = useRef<{
    key: string;
    payload: string;
  } | null>(null);

  const mutation = useMutation({
    mutationKey: ["submit-booking"],

    mutationFn: async (data: BookingFormValues) => {
      const payload = JSON.stringify(data);

      if (
        !submission.current ||
        submission.current.payload !== payload
      ) {
        submission.current = {
          key: crypto.randomUUID(),
          payload,
        };
      }

      return submitBooking(data, submission.current.key);
    },

    retry: false,

    onSuccess: (response) => {
      if (response.success && response.data) {
        submission.current = null;
      }
    },
  });

  return mutation;
}