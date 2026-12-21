interface BookingConfirmationEmail {
  fullName: string;
  referenceId: string;
  submittedAt: Date;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function bookingConfirmationTemplate({
  fullName,
  referenceId,
  submittedAt,
}: BookingConfirmationEmail) {
  const name = escapeHtml(fullName);
  const reference = escapeHtml(referenceId);

  const date = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(submittedAt);

  return `
    <!DOCTYPE html>
    <html lang="en">
      <body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,sans-serif;color:#0f172a;">
        <div style="max-width:600px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">

          <div style="background:#047857;padding:28px;text-align:center;">
            <h1 style="margin:0;color:#ffffff;font-size:28px;">
              Lendora
            </h1>
            <p style="margin:8px 0 0;color:#d1fae5;font-size:14px;">
              Finance for growing businesses
            </p>
          </div>

          <div style="padding:32px;">
            <h2 style="margin-top:0;font-size:24px;">
              Enquiry received successfully
            </h2>

            <p>Hello ${name},</p>

            <p style="line-height:1.7;color:#475569;">
              Thank you for exploring business financing with Lendora.
              Your financing enquiry has been received and recorded.
            </p>

            <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:24px;margin:24px 0;text-align:center;">
              <p style="margin:0;color:#475569;font-size:14px;">
                Your enquiry reference
              </p>

              <p style="margin:12px 0;color:#047857;font-size:20px;font-weight:bold;word-break:break-all;">
                ${reference}
              </p>

              <p style="margin:0;font-size:12px;color:#475569;">
                Submitted on ${date} IST
              </p>
            </div>

            <h3>What happens next?</h3>

            <p style="line-height:1.7;color:#475569;">
              Please retain your reference number for future communication.
              Financing eligibility is subject to further assessment.
            </p>

            <p style="line-height:1.7;color:#475569;">
              Submission of an enquiry does not guarantee loan approval.
            </p>

            <p style="margin-top:32px;">
              Regards,<br />
              <strong>Team Lendora</strong>
            </p>
          </div>

          <div style="padding:24px;background:#f1f5f9;text-align:center;font-size:12px;color:#475569;">
            This is an automated confirmation from the Lendora demonstration application.
            <br /><br />
            © 2026 Lendora
          </div>

        </div>
      </body>
    </html>
  `;
}