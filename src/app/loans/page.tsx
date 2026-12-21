import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { createMetadata } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/button";
import { LoanProducts } from "@/components/sections/loan-products";
import { EMICalculator } from "@/components/calculator/emi-calculator";
import { HowItWorks } from "@/components/sections/how-it-works";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = createMetadata({
  title: "Business Financing Products",
  description:
    "Explore working capital, business expansion and equipment financing options for your business.",
  path: "/loans",
});

export default function LoansPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="grid-background absolute inset-0 -z-10 opacity-20"
        />

        <div className="site-container py-20 text-center sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Business financing
          </p>

          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            The right financing for
            <span className="brand-gradient-text block">
              your next move.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted-foreground">
            Explore financing options for everyday business
            expenses, expansion and essential equipment.
            Understand your potential repayments before
            submitting an enquiry.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="rounded-xl"
              nativeButton={false}
              render={<Link href="/apply" />}
            >
              Start Your Enquiry
              <ArrowUpRight className="size-4" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="rounded-xl"
              nativeButton={false}
              render={<Link href="#emi-calculator" />}
            >
              Calculate EMI
              <ArrowDown className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      <LoanProducts />
      <EMICalculator />
      <HowItWorks />
      <CTASection />
    </>
  );
}