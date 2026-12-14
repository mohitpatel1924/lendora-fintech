import { HeroSection } from "@/components/sections/hero-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { LoanProducts } from "@/components/sections/loan-products";
import { HowItWorks } from "@/components/sections/how-it-works";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <LoanProducts />
      <HowItWorks />
      <FAQSection />
      <CTASection />
    </>
  );
}