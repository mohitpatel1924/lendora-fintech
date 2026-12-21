# Public Website + Booking Flow — FinTech

| Internship details | |
| --- | --- |
| Brand | Lendora |
| Organization | MaMo TechnoLabs LLP |
| Intern | Mohit Patel |
| Role | Full Stack Web Development Intern |

## Project description and objectives

Lendora is a public website for small business owners considering financing. The project connects product discovery and repayment estimates to a three-step enquiry. Its objectives were to make options easy to compare on different screen sizes, validate submissions consistently and prevent accidental duplicates when networks or users retry a request.

## Implemented features

- Nine public pages with product comparisons, eligibility guidance, searchable FAQs, a responsive layout and light and dark themes.
- Interactive EMI estimates with a chart showing the principal and interest portions.
- Personal, business and financing steps with consent, server-side validation and a copyable reference.
- PostgreSQL persistence, replay protection, a 16 KiB request limit, a spam trap and a distributed rate limiter.
- Resend integration with recipient cooldown and email status tracking. Provider behavior was tested with mocks.
- Canonical links, sitemap, robots directives, focus styles, keyboard navigation and reduced-motion support.

## Technologies

Next.js, React, TypeScript, Tailwind CSS, Motion, Recharts and next-themes power the interface. React Hook Form, Zod, Axios and TanStack Query handle form state and requests. Prisma connects to PostgreSQL. Upstash Redis and Resend support request controls and confirmations. Vitest, Playwright and ESLint provide automated verification.

## Technical challenges and solutions

| Challenge | Solution |
| --- | --- |
| Two requests can reach the database before either sees an existing booking | A unique key enforces one insert. The losing request reads the stored fingerprint and returns either the original reference or a conflict. |
| A request can arrive without a reliable length header | Count streamed bytes and stop when the 16 KiB budget is exceeded. |
| Several server instances must enforce the same quota | A Redis script records timestamps atomically and admits five valid requests per trusted IP in a rolling ten-minute period. |
| Retries could generate unwanted emails | Only a successful insert enters the email path. A provider idempotency key and Redis recipient cooldown provide additional protection. |
| Production services cannot be assumed available during testing | Use a loopback PostgreSQL target, isolated test servers, fictional submissions and mocked email delivery. |

## Learning outcomes

I learned to separate client feedback from server validation, use a database constraint to resolve concurrent writes and test retry behavior over HTTP. I also learned to distinguish a successful build, a saved enquiry, provider acceptance and inbox delivery. Each needs its own evidence.

## Verification results

| Local verification | Actual result |
| --- | --- |
| Vitest | 34 of 34 tests passed in four files |
| Playwright | 46 of 46 passed across desktop Chromium and Pixel 7 emulation |
| PostgreSQL integration | One test passed all five scenarios, including five simultaneous submissions |
| Prisma | Schema valid and both migrations current on the isolated local database |
| TypeScript and ESLint | Passed with zero lint warnings |
| npm audit | Zero known vulnerabilities reported at verification time |
| Production build | Prisma generation and Next.js build passed |

The integration test covered creation, replay, changed details under the same key, a missing key and concurrent requests. The race produced one new booking and four matching replays. Real email delivery was disabled.

## Submission links

| Item | Availability |
| --- | --- |
| GitHub repository | No remote configured. Proposed repository name is `lendora-fintech`. Destination and visibility require approval. |
| Deployed preview | No verified URL available. |
| Walkthrough video | [Insert approved video URL after recording] |
| Supporting documents | [README](../README.md) · [Recording script](walkthrough-script.md) · [Verification checklist](completion.md) |

## Known limitations

Neon cloud connectivity remains unresolved. Production booking, hosted Redis enforcement and live email delivery have not been verified. The local browser suite uses Chromium and mobile emulation. Physical devices and screen readers require additional review. The application records enquiries and does not make lending decisions.

## Final submission checklist

- [x] Document architecture, setup, booking API and deployment requirements.
- [x] Verify local tests, migration status, static checks and production build.
- [x] Review Git exclusions and prepare the local repository for submission.
- [x] Prepare the walkthrough script and recording sequence.
- [ ] Record the walkthrough and insert the approved video link.
- [ ] Approve the GitHub destination and visibility, push and insert the repository URL.
- [ ] Resolve Neon connectivity and verify hosted booking, Redis and confirmation delivery with authorized test resources.
- [ ] Obtain deployment approval and add the verified preview link.
- [ ] Review and submit the final links and documents.
