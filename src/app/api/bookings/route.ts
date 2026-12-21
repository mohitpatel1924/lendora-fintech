import { NextResponse } from "next/server";
import { z } from "zod";
import { bookingSchema } from "@/lib/validations/booking";
import { createBooking } from "@/services/server/booking.service";
import { IdempotencyConflictError } from "@/lib/server/idempotency";

import { bookingRetryAfter, BodyTooLarge, readBooking } from "@/lib/server/booking-guard";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type");

  if (contentType?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return NextResponse.json(
      {
        success: false,
        message: "Content type must be application/json",
      },
      { status: 415 }
    );
  }

  let body: unknown;

  try {
    body = await readBooking(request);
  } catch (error) {
    if (error instanceof BodyTooLarge) {
      return NextResponse.json(
        { success: false, message: "Request exceeds 16 KiB" },
        { status: 413 }
      );
    }
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON request",
      },
      { status: 400 }
    );
  }

  const result = bookingSchema.strict().safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Please provide valid enquiry details",
        errors: z.flattenError(result.error).fieldErrors,
      },
      { status: 400 }
    );
  }

  const key = z.uuid().safeParse(
    request.headers.get("idempotency-key")
  );

  if (!key.success) {
    return NextResponse.json(
      {
        success: false,
        message: "A valid idempotency key is required",
      },
      { status: 400 }
    );
  }

  try {
    const retryAfter = await bookingRetryAfter(request.headers);
    if (retryAfter) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(retryAfter) } }
      );
    }
  } catch {
    return NextResponse.json(
      { success: false, message: "Temporarily unavailable. Please try again later." },
      { status: 503, headers: { "Retry-After": "60" } }
    );
  }

  try {
    const booking = await createBooking(result.data, key.data);

    return NextResponse.json(
      {
        success: true,
        message: booking.duplicate
          ? "Your enquiry has already been submitted"
          : "Your enquiry has been submitted successfully",
        data: booking,
      },
      {
        status: booking.duplicate ? 200 : 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    if (error instanceof IdempotencyConflictError) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 409 }
      );
    }

    console.error("Booking creation failed");

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your enquiry. Please try again later.",
      },
      { status: 500 }
    );
  }
}