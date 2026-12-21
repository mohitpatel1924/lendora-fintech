import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { createMetadata } from "@/lib/seo/metadata";
export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Understand how information is handled within the Lendora demonstration application.",
  path: "/privacy",
  noIndex: true,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        badge="Privacy"
        title="Your information."
        highlight="Your privacy."
        description="Information about the intended handling of financing enquiry data."
      />

      <section className="site-container section-spacing">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="rounded-xl border border-border bg-muted p-5 text-sm">
            Demonstration notice: This page is a draft and
            requires approval before production use.
          </div>

          <article>
            <h2 className="text-2xl font-semibold">
              Information collection
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              The enquiry form is intended to collect contact
              details, business information and financing
              requirements relevant to the submitted request.
            </p>
          </article>

          <article>
            <h2 className="text-2xl font-semibold">
              Intended use of information
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Submitted information is intended to support
              enquiry processing and related communication.
            </p>
          </article>

          <article>
            <h2 className="text-2xl font-semibold">
              Data protection
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Data retention, sharing, security measures and
              privacy rights must be defined in the approved
              production privacy policy.
            </p>
          </article>

          <article>
            <h2 className="text-2xl font-semibold">
              Demonstration use
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Please do not submit sensitive financial
              information or real identification documents
              through this demonstration website.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}