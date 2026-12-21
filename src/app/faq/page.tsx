import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { SearchableFAQ } from "@/components/sections/searchable-faq";
import { CTASection } from "@/components/sections/cta-section";
import { createMetadata } from "@/lib/seo/metadata";
export const metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about financing enquiries, eligibility, repayment estimates and application procedures.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <PageHeader
        badge="Help centre"
        title="Your questions."
        highlight="Clear answers."
        description="Explore frequently asked questions about business financing and the enquiry process."
      />

      <SearchableFAQ />

      <CTASection />
    </>
  );
}