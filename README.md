# Lendora FinTech

**Public Website + Booking Flow — FinTech**

MaMo TechnoLabs LLP · Full Stack Web Development Internship · Mohit Patel

Lendora helps small business owners compare financing options, estimate monthly repayments and submit an enquiry. A reference number confirms receipt. Lending decisions and disbursements are outside the application.

**Project status** — The booking API has been verified with local PostgreSQL. Neon connectivity is unresolved. Production bookings and live email delivery remain unverified.

## Objectives and features

- Help owners compare working capital, business expansion and equipment finance through product pages, eligibility information and searchable FAQs.
- Make repayment estimates understandable with adjustable amount, interest and tenure controls, an EMI estimate and a principal-versus-interest chart.
- Collect personal, business and financing details in three steps, with field validation, consent and a copyable booking reference.
- Preserve a single enquiry during retries and concurrent submissions. Limit abuse without losing a saved enquiry when confirmation email fails.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Website | Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Motion, next-themes, Recharts |
| Forms and requests | React Hook Form, Zod, TanStack Query, Axios |
| Persistence | Prisma ORM 7, PostgreSQL, pg driver adapter |
| External integrations | Upstash Redis and Ratelimit, Resend |
| Quality and delivery | Vitest, Playwright, ESLint, npm, Vercel configuration |

## System architecture

```mermaid
flowchart TD
    Visitor[Visitor] --> UI[Next.js public pages]
    UI --> EMI[Browser EMI calculator]
    UI --> Form[Three-step enquiry form]
    Form -->|JSON and UUID| API[POST /api/bookings]
    API --> Check[Body limit and Zod validation]
    Check -->|Valid request| Guard[Rate limiter]
    Guard <-->|Rolling window| Redis[(Upstash Redis)]
    Guard -->|Allowed| Service[Booking service]
    Service <-->|Prisma| DB[(PostgreSQL)]
    Service -->|New record only| Mail[Confirmation service]
    Mail -->|Recipient cooldown| Redis
    Mail -->|When configured and allowed| Resend[Resend]
    Service -->|Reference or replay| Form
```

The diagram shows the configured service paths. Local development can run without Redis or Resend. The EMI calculator runs independently of the booking API.

## Project structure

```text
src/
  app/                 Public pages, metadata routes, global CSS and API
  components/          Layout, booking, calculator, sections and UI
  config/              Product catalogue, form options, FAQs and site data
  hooks/               Client submission and retry state
  lib/                 Validation, calculations, database, email and guards
  services/            HTTP client and server-side booking services
  styles/              Shared design tokens
  types/               Booking response types
prisma/                Schema and versioned SQL migrations
tests/                 Unit, browser and integration suites
docs/                  Walkthrough, verification and submission documents
prisma.config.ts       Prisma CLI connection and migration paths
vercel.json            Deployment build settings
```

## Local installation and PostgreSQL

From the repository root, use npm, Node.js and a running PostgreSQL instance. Local checks used Node.js 26 and PostgreSQL 17. The examples assume a Unix shell and a local role with database creation privileges.

```sh
cp -n .env.example .env
createdb lendora
```

Skip database creation if the database already exists. Set the local connection in .env before installing dependencies because the postinstall script loads Prisma configuration. Verify the target, especially any existing DIRECT_URL, before applying migrations.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Runtime PostgreSQL connection. The template points to localhost. |
| `DIRECT_URL` | Optional direct migration connection. Prisma CLI prefers it over DATABASE_URL. |
| `NEXT_PUBLIC_SITE_URL` | Public origin for canonical links and metadata. Use http://localhost:3000 locally. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Configure both for distributed limits. Leave both empty for offline development. |
| `RESEND_API_KEY`, `EMAIL_FROM` | Optional provider and verified sender. Leave empty for demos and automated tests. |
| `TEST_DATABASE_URL` | Shell-only integration target on 127.0.0.1. Use a dedicated database. |

Only the public origin belongs in browser configuration. Keep credentials out of Git, screenshots and recordings.

```sh
npm ci
npx prisma validate
npm run db:deploy
npm run db:status
npm run dev
```

Open [the local website](http://localhost:3000). The two checked-in migrations create the bookings table and add idempotency fields and a unique index. Run `npm run db:generate` after schema changes. Never reset a populated database to resolve migration differences.

## Design system, accessibility and SEO

[Design tokens](src/styles/tokens.css) define light and dark values for surfaces, text, borders, accents and shadows. [Global styles](src/app/globals.css) expose these through Tailwind utilities. The theme provider starts with the system preference, toggles a class on the root element and persists the choice under `lendora-theme`.

A keyboard skip link, visible focus styles, reduced-motion handling, labelled controls and a current-step indicator support navigation. The nine public pages have canonical links. The sitemap lists seven indexable pages, excluding privacy and terms. Robots directives exclude the API. See [metadata](src/lib/seo/metadata.ts), [sitemap](src/app/sitemap.ts) and [robots](src/app/robots.ts).

## Idempotency and confirmation


- The booking hook uses TanStack Query and Axios. It keeps the same UUID for unchanged retries while the form remains mounted. Refreshing or changing the submission can create a new key.
- The route applies the request budget and validates JSON. The server service fingerprints normalized fields and inserts through Prisma with the PostgreSQL adapter. The unique database index resolves races. A losing insert reads the winning record and checks its fingerprint.
- Only the winning insert attempts a Resend confirmation. The provider key includes the booking reference. When Redis is configured, one confirmation attempt per normalized email address is allowed every ten minutes, even across different booking keys. A suppressed or failed send does not invalidate a booking. The cooldown also applies after provider failure. Provider acceptance updates emailSentAt. A failed send leaves the booking intact. Replaying a booking does not retry email. There is no background delivery queue.

## Booking API

Send `POST /api/bookings` with `Content-Type: application/json` and `Idempotency-Key: <UUID>`. Generate a fresh UUID for each intentional enquiry. Keep it for retries. The maximum body is 16,384 bytes. Omit the hidden website field or leave it empty.

```json
{
  "fullName": "Demo User",
  "email": "demo@example.test",
  "phone": "9876543210",
  "businessName": "Demo Retail Store",
  "businessType": "Retail Shop",
  "city": "Vadodara",
  "businessDuration": "2 to 5 years",
  "monthlyRevenue": "₹50,000 - ₹1,00,000",
  "loanProduct": "working-capital",
  "loanAmount": 250000,
  "tenure": 24,
  "purpose": "Purchase additional inventory for business expansion.",
  "consent": true
}
```

Use whole rupees from ₹10,000 to ₹10,00,000 and a supported tenure in months. See [field constraints](src/lib/validations/booking.ts) and [allowed options](src/config/booking.ts).

| HTTP | Meaning |
| --- | --- |
| 201 / 200 | Created / matching replay. The response includes success, message and data with referenceId, status, submittedAt, emailSent and duplicate. |
| 400 | Invalid JSON, fields or key. Field errors may be included. |
| 409 | The key belongs to different details. |
| 413 / 415 | Body too large / unsupported media type. |
| 429 / 503 | Request limit reached / limiter unavailable. Observe Retry-After. |
| 500 | Unexpected server error. Retry unchanged details with the same key. |

Each IP may make five valid submissions in any rolling ten minutes, including retries. Only requests with a valid body and UUID consume quota. Upstash Redis stores timestamps under a hashed Vercel IP. Outside Vercel, configured Redis uses one shared bucket. Local development without Redis skips throttling. Production returns 503 if the limiter is unavailable. Different keys can create separate enquiries with identical details.

## Production safeguards

Production CSP limits resource origins and blocks framing and embedded objects. Inline scripts and styles remain allowed for static Next.js hydration, theme initialization and runtime styling. Recheck all nine pages for browser policy violations when introducing external resources. All API responses use no-store. Keep Redis and Resend credentials out of public variables.

## Automated testing

```sh
npm run lint -- --max-warnings=0
npm run typecheck
npm test
npm audit
npx playwright install chromium
npm run test:e2e
npm run build
```

For integration tests, prepare a dedicated local database. The following example assumes a local role with permission to create databases. Adjust the connection for your local authentication.

```sh
createdb lendora_test
export TEST_DATABASE_URL=postgresql://127.0.0.1:5432/lendora_test
DIRECT_URL="$TEST_DATABASE_URL" DATABASE_URL="$TEST_DATABASE_URL" npx prisma migrate deploy
npm run test:integration
```

Run the two Playwright commands sequentially. Both start a fresh server on 127.0.0.1 port 3317 and clear email and Redis credentials. Browser tests have no database URL. Integration accepts only a loopback database and leaves two fictional rows per successful run. Vitest mocks Resend and the Redis REST boundary.

### Local verification results

| Local verification | Actual result |
| --- | --- |
| Vitest | 34 of 34 tests passed in four files |
| Playwright | 46 of 46 passed across desktop Chromium and Pixel 7 emulation |
| PostgreSQL integration | One test passed all five scenarios, including five simultaneous submissions |
| Prisma | Schema valid and both migrations current on the isolated local database |
| TypeScript and ESLint | Passed with zero lint warnings |
| npm audit | Zero known vulnerabilities reported at verification time |
| Production build | Prisma generation and Next.js build passed |

The concurrency scenario returned one 201 and four 200 responses with the same reference. Real email delivery was disabled.

## Neon and Vercel release

1. Provision separate Neon databases or branches for production and previews. Use TLS and verified certificates. Set DATABASE_URL to the pooled endpoint for a dedicated runtime role. Grant schema usage and only the required booking reads, inserts and email tracking updates. Keep schema ownership and DDL rights in a separate migration role.
2. In a trusted migration job set DIRECT_URL to the direct endpoint for that same target. Review migration history and backups, then run `npx prisma migrate status`, `npx prisma migrate deploy` and verify status again. Builds do not run migrations.
3. Configure Vercel with the checked-in vercel.json. Set NEXT_PUBLIC_SITE_URL to the approved HTTPS origin before building. Make Vercel system variables available for IP handling. Configure UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for a writable Redis database. Keep preview resources separate.
4. For confirmations, configure RESEND_API_KEY and EMAIL_FROM with a verified sending domain. Keep provider secrets server-side and out of logs. Leave sending disabled in tests and previews.
5. After approval, verify preview headers, canonical URLs, sitemap.xml and robots.txt. Check distributed throttling and booking replays against staging resources. Verify provider acceptance and inbox delivery separately using an authorized test inbox. Review access, retention and privacy notices before collecting personal data.

## Known limitations

- Neon connectivity is unresolved. No deployed preview or live booking verification is available.
- Upstash and Vercel IP handling require a hosted environment check. Resend tests use a mock and cannot confirm inbox delivery.
- The browser suite covers desktop Chromium and Pixel 7 emulation. Screen readers, other browser engines and physical devices require separate review.
- Email has no automatic retry queue. A new UUID can create another enquiry even if the details match.

## Author

**Mohit Patel** · Full Stack Web Development Intern · MaMo TechnoLabs LLP

[Verification checklist](docs/completion.md) · [Walkthrough script](docs/walkthrough-script.md) · [Internship submission](docs/final-submission.md)
