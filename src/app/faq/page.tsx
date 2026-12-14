import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { SearchableFAQ } from "@/components/sections/searchable-faq";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about business financing, eligibility and loan enquiries.",
};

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