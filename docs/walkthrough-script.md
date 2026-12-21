# Lendora walkthrough script

Aim for 2 minutes 35 seconds at a conversational pace. The italic lines are screen directions.

## Recording checklist

- [ ] Start the local app against a dedicated, migrated PostgreSQL database. Disable real email delivery and use fictional details from the README.
- [ ] Prepare a desktop window, a mobile viewport and a second tab with the demo form partly filled. Test the microphone and zoom level.
- [ ] Close private tabs, hide notifications and clear terminal scrollback. Keep environment files, database URLs, request payloads and provider dashboards off screen.
- [ ] Prepare a cropped view of the passing integration test and the Prisma schema. Show a success screen only after a successful local submission.
- [ ] Review the finished recording for legibility, private data and accurate status statements before sharing.

## Suggested screen sequence and narration

### 0:00–0:20 · Homepage

*Open the local homepage and scroll to the financing options.*

Hi, I’m Mohit Patel. During my full stack web development internship at MaMo TechnoLabs LLP, I worked on Lendora. It helps small business owners explore financing, estimate repayments and send an enquiry. I’ll walk you through the local application using a fictional retail store.

### 0:20–0:45 · Products and EMI calculator

*Show the three products. Adjust the amount and tenure, then point to the chart.*

Imagine the store needs extra inventory before a busy season. Working capital fits that need. The other options cover business expansion and equipment purchases. Here I can change the amount, interest rate and repayment period. Watch the monthly estimate and the principal and interest chart update together. These figures are illustrative.

### 0:45–1:03 · Mobile layout and theme

*Narrow the viewport, open the mobile navigation and switch themes.*

On a smaller screen the sections stack vertically. I can still reach the calculator and start an enquiry. Switching to dark mode updates the shared design tokens, and the site remembers my choice when I return.

### 1:03–1:38 · Booking and validation

*Open Apply. Try continuing with empty fields, then switch to the prepared fictional form and finish the three steps.*

The form starts with personal details. If I miss a required field, I get feedback before moving on. Next I enter the store’s business details, then choose the product, amount and repayment period. I review the enquiry and give consent. The server validates these fields again before it accepts a submission.

### 1:38–2:10 · API and database

*Submit locally. Show the reference, then the Booking model and the integration test summary.*

The form sends a request to the bookings API with a unique submission key. Prisma saves the enquiry in PostgreSQL. If the connection drops, retrying with the same details and key returns the original reference. We tested five simultaneous requests against a local database. One created a booking and four returned the same reference. That reference confirms receipt. Loan approval is a separate process.

### 2:10–2:35 · Confirmation and release status

*Show the mocked confirmation test and the verification table in the README.*

Only a new booking can trigger a confirmation. The email provider was mocked in testing, so we haven’t verified inbox delivery. The local tests and production build passed. Neon connectivity remains unresolved, and the hosted booking flow still needs verification. Thank you for watching.
