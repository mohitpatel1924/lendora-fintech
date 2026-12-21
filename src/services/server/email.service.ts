import { reserveConfirmation } from "@/lib/server/booking-guard";
import { Resend } from "resend";
import { bookingConfirmationTemplate } from "@/lib/email/booking-confirmation";

interface ConfirmationEmailData {
  email: string;
  fullName: string;
  referenceId: string;
  submittedAt: Date;
}

export async function sendBookingConfirmation(
  booking: ConfirmationEmailData
) {
  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.EMAIL_FROM;

  if (!apiKey || !sender) {
    return false;
  }

  try {
    if (!(await reserveConfirmation(booking.email))) return false;
    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send(
      {
        from: sender,
        to: booking.email,
        subject: `Lendora Enquiry Confirmation - ${booking.referenceId}`,
        html: bookingConfirmationTemplate({
          fullName: booking.fullName,
          referenceId: booking.referenceId,
          submittedAt: booking.submittedAt,
        }),
        text: `Hello ${booking.fullName},

Your Lendora financing enquiry has been received.

Reference ID: ${booking.referenceId}

Submission does not guarantee loan approval.

Regards,
Team Lendora`,
      },
      {
        idempotencyKey: `booking-confirmation/${booking.referenceId}`,
      }
    );

    if (error || !data?.id) {
      console.error("Confirmation email request failed");
      return false;
    }

    return true;
  } catch {
    console.error("Confirmation email service unavailable");
    return false;
  }
}