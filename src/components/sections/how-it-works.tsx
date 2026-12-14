import Link from "next/link";
import {
  UserRound,
  Store,
  ClipboardCheck,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: UserRound,
    title: "Tell us about yourself",
    description:
      "Enter your basic personal information and contact details.",
  },
  {
    number: "02",
    icon: Store,
    title: "Share your business details",
    description:
      "Provide information about your business and its financing needs.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Submit your enquiry",
    description:
      "Review your information, submit your request and receive a confirmation.",
  },
];

export function HowItWorks() {
  return (
    <section className="section-spacing border-y border-border bg-(--surface)">
      <div className="site-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            How it works
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Three simple steps.
            <span className="brand-gradient-text block">
              One step closer to growth.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-muted-foreground">
            Start your financing enquiry without a complicated
            application process.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-9 hidden border-t border-dashed border-primary/40 md:block"
          />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.number}
                className="relative text-center"
              >
                <div className="relative mx-auto flex size-20 items-center justify-center rounded-3xl border border-primary/20 bg-card text-primary">
                  <Icon className="size-9" />

                  <span className="absolute -right-2 -top-2 flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 text-center">
          <Button
            size="lg"
            className="brand-shadow rounded-xl"
            nativeButton={false}
            render={<Link href="/apply" />}
          >
            Start Your Enquiry
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}