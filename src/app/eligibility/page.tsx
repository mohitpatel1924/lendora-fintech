import type { Metadata } from "next";
import Link from "next/link";
import {
  Store,
  UserRound,
  FileText,
  Wallet,
  CheckCircle2,
  ArrowUpRight,
  Info,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections/cta-section";
import { createMetadata } from "@/lib/seo/metadata";
 export const metadata = createMetadata({
  title: "Business Financing Eligibility",
  description:
    "Understand common business financing requirements and prepare your information before submitting an enquiry.",
  path: "/eligibility",
});

const requirements = [
  {
    icon: UserRound,
    title: "Personal information",
    description:
      "Basic personal details and valid contact information.",
  },
  {
    icon: Store,
    title: "Business information",
    description:
      "Business name, business type and operating location.",
  },
  {
    icon: Wallet,
    title: "Financing requirements",
    description:
      "Expected financing amount and the purpose of the loan.",
  },
  {
    icon: FileText,
    title: "Supporting documents",
    description:
      "Relevant identification and business documents, if requested.",
  },
];

const documents = [
  "Government-issued identity proof",
  "Business registration documents, if applicable",
  "Business address information",
  "Recent financial or bank statements, if requested",
  "Details of existing business obligations",
];

export default function EligibilityPage() {
  return (
    <>
      <PageHeader
        badge="Eligibility"
        title="Be prepared for"
        highlight="your next opportunity."
        description="Understand the information that may be required before submitting a business financing enquiry."
      />

      <section className="site-container section-spacing">
        <h2 className="text-3xl font-bold tracking-tight">
          What you should prepare
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {requirements.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="card-shadow rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-7 sm:p-10">
            <h2 className="text-2xl font-semibold">
              Possible document requirements
            </h2>

            <ul className="mt-7 space-y-5">
              {documents.map((document) => (
                <li
                  key={document}
                  className="flex items-start gap-3 text-sm"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  {document}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-7 sm:p-10">
            <Info className="size-9 text-primary" />

            <h2 className="mt-5 text-2xl font-semibold">
              Important information
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Final eligibility, document requirements and
              financing terms depend on the applicable lending
              policies and assessment process.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              Submitting an enquiry does not guarantee
              financing approval.
            </p>

            <Button
              size="lg"
              className="mt-7 rounded-xl"
              nativeButton={false}
              render={<Link href="/apply" />}
            >
              Start Your Enquiry
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}