import { NextResponse } from "next/server";
import { z } from "zod";

import { bookingSchema } from "@/lib/validations/booking";
import { createBooking } from "@/services/server/booking.service";



export async function POST(request: Request) {
  const contentType = request.headers.get("content-type");

  if (!contentType?.includes("application/json")) {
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
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON request",
      },
      { status: 400 }
    );
  }

  const result = bookingSchema.safeParse(body);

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

  try {
    const booking = await createBooking(result.data);

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully",
        data: booking,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Booking creation failed:",
      error instanceof Error ? error.name : "Unknown error"
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to submit your enquiry. Please try again later.",
      },
      { status: 500 }
    );
  }
}