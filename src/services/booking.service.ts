import { apiClient } from "@/lib/api/client";
import type { BookingFormValues } from "@/lib/validations/booking";
import type { BookingResponse } from "@/types/booking";

export async function submitBooking(
  data: BookingFormValues,
  idempotencyKey: string
) {
  const response = await apiClient.post<BookingResponse>(
    "/bookings",
    data,
    {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    }
  );

  return response.data;
}