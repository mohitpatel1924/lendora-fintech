# Submission checklist

## Verified locally

- [x] Prisma schema validated. Both migrations applied to a fresh PostgreSQL 17 cluster and migration status reported up to date.
- [x] Vitest passed 34 tests across four files. Redis responses and Resend were mocked.
- [x] Playwright passed 46 browser tests across desktop Chrome and Pixel 7 emulation. Coverage includes all nine pages, horizontal overflow, theme switching, keyboard skip navigation, canonical links, seven sitemap entries and robots directives.
- [x] One integration test passed all five scenarios. Creation, replay, conflicting payload, missing key and five concurrent submissions were checked. The race yielded one 201, four 200s and one reference.
- [x] ESLint passed with zero warnings. TypeScript, npm dependency tree, npm ci dry run, production build and Git whitespace checks passed.
- [x] npm audit reported zero known vulnerabilities. No matches for checked private environment values appeared in repository files, static assets or rendered HTML.
- [x] Chromium reported no CSP violations or page errors across nine pages in report-only and enforced production checks. The policy allows inline scripts and styles.
- [x] Local Redis admitted five of twelve concurrent attempts. Expiring one entry released one slot. Mocked recipient cooldown and provider tests passed.
- [x] Local production smoke test returned 200 with six security headers. Missing Redis settings returned 503 with no-store and a 60-second Retry-After.
- [x] Added environment template, deployment settings, setup guide, API contract and walkthrough. Existing application data and migrations were preserved.

## Pending before release

- [ ] Configure Neon roles and TLS endpoints, review backups and apply migrations to the approved target.
- [ ] Validate Upstash credentials, IP isolation and shared limits across Vercel instances.
- [ ] Verify the Resend domain, acceptance and inbox delivery with authorization. No real email was sent.
- [ ] Review contrast, screen-reader behavior and real-device layouts. Automated coverage is limited to Chromium.
- [ ] Track ESLint 10 support in Next.js plugin peer ranges. The compatible ESLint 9 line is deprecated.
- [ ] Confirm the public origin and production privacy requirements. Obtain approval before pushing or deploying.
