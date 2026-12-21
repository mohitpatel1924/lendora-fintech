import { HeroSection } from "@/components/sections/hero-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { LoanProducts } from "@/components/sections/loan-products";
import { HowItWorks } from "@/components/sections/how-it-works";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import { EMICalculator } from "@/components/calculator/emi-calculator";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Finance for Growing Businesses | Lendora",
  description:
    "Explore small business financing, working capital, equipment finance and flexible financing enquiries with Lendora.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <LoanProducts />
      <EMICalculator />
      <HowItWorks />
      <FAQSection />
      <CTASection />
    </>
  );
}