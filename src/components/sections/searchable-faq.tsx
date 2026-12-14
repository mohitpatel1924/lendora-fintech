"use client";

import { useState } from "react";
import { Search, CircleHelp } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { faqs } from "@/config/faqs";

export function SearchableFAQ() {
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search) ||
      faq.answer.toLowerCase().includes(search)
  );

  return (
    <section className="site-container section-spacing">
      <div className="mx-auto max-w-3xl">
        <label
          htmlFor="faq-search"
          className="mb-3 block text-sm font-medium"
        >
          Search frequently asked questions
        </label>

        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />

          <Input
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search your question..."
            className="h-14 rounded-xl pl-12"
          />
        </div>

        <p
          role="status"
          className="mt-4 text-sm text-muted-foreground"
        >
          {filteredFAQs.length} questions found
        </p>

        {filteredFAQs.length > 0 ? (
          <Accordion className="mt-8 space-y-4">
            {filteredFAQs.map((faq) => (
              <AccordionItem
                key={faq.question}
                value={faq.question}
                className="rounded-2xl border border-border bg-card px-6"
              >
                <AccordionTrigger className="py-6 text-left font-medium">
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent className="pb-6 leading-7 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="mt-10 rounded-3xl border border-border bg-card p-12 text-center">
            <CircleHelp className="mx-auto size-12 text-muted-foreground" />

            <h2 className="mt-5 text-xl font-semibold">
              No questions found
            </h2>

            <p className="mt-3 text-sm text-muted-foreground">
              Try searching with a different keyword.
            </p>

            <Button
              variant="outline"
              className="mt-6"
              onClick={() => setQuery("")}
            >
              Clear Search
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}