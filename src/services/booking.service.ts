import { apiClient } from "@/lib/api/client";
import type { BookingFormValues } from "@/lib/validations/booking";
import type { BookingResponse } from "@/types/booking";

export async function submitBooking(data: BookingFormValues) {
  const response = await apiClient.post<BookingResponse>(
    "/bookings",
    data
  );

  return response.data;
}
