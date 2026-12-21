import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { createMetadata } from "@/lib/seo/metadata";
export const metadata = createMetadata({
  title: "Terms and Conditions",
  description:
    "Read the demonstration terms and conditions for using Lendora.",
  path: "/terms",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        badge="Terms"
        title="Understanding"
        highlight="the enquiry process."
        description="General information about using the Lendora demonstration website."
      />

      <section className="site-container section-spacing">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="rounded-xl border border-border bg-muted p-5 text-sm">
            Demonstration notice: These terms are a draft and
            are not approved production lending terms.
          </div>

          <article>
            <h2 className="text-2xl font-semibold">
              Website purpose
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              This website demonstrates a digital business
              financing enquiry experience.
            </p>
          </article>

          <article>
            <h2 className="text-2xl font-semibold">
              Financing enquiries
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Submitting an enquiry does not constitute loan
              approval, a lending agreement or a commitment
              to provide financing.
            </p>
          </article>

          <article>
            <h2 className="text-2xl font-semibold">
              Calculator estimates
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              EMI calculations are illustrative estimates and
              do not represent confirmed interest rates,
              repayment schedules or lending offers.
            </p>
          </article>

          <article>
            <h2 className="text-2xl font-semibold">
              Production requirements
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Final lending terms, applicable fees and legal
              obligations must be established through approved
              documentation before production use.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}