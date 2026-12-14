import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";
import { faqs } from "@/config/faqs";

export function FAQSection() {
  return (
    <section className="section-spacing">
      <div className="site-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            FAQs
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Questions?
            <span className="brand-gradient-text block">
              We&apos;ve got answers.
            </span>
          </h2>

          <p className="mt-5 max-w-md leading-7 text-muted-foreground">
            Find answers to common questions about business
            financing and the online enquiry process.
          </p>

          <div className="mt-8 rounded-2xl border border-border bg-card p-6">
            <MessageCircle className="size-7 text-primary" />

            <h3 className="mt-4 font-semibold">
              Still have questions?
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Visit our contact page for further assistance.
            </p>

            <Button
              variant="outline"
              className="mt-5"
              nativeButton={false}
              render={<Link href="/contact" />}
            >
              Contact Us
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>

        <Accordion className="space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
              className="rounded-2xl border border-border bg-card px-5"
            >
              <AccordionTrigger className="py-5 text-left font-medium">
                {faq.question}
              </AccordionTrigger>

              <AccordionContent className="pb-5 leading-7 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}