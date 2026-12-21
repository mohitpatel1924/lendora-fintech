import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="site-container pb-20">
      <div className="relative isolate overflow-hidden rounded-3xl bg-(--cta-background) px-6 py-16 text-white sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-20 -z-10 size-80 rounded-full bg-emerald-400/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-teal-400/10 blur-3xl"
        />

        <TrendingUp
          aria-hidden="true"
          className="absolute -right-10 bottom-0 -z-10 hidden size-80 text-white/5 lg:block"
          strokeWidth={1}
        />

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">
            Your next chapter
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
            Ready to grow
            <span className="block text-emerald-300">
              your business?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-emerald-50/80">
            Take the first step towards exploring financing
            opportunities for your business.
          </p>

          <Button
            size="lg"
            className="mt-8 h-13 rounded-xl bg-white px-8 text-(color:--cta-background) hover:bg-emerald-50"
            nativeButton={false}
            render={<Link href="/apply" />}
          >
            Start Your Enquiry
            <ArrowUpRight className="size-5" />
          </Button>

          <p className="mt-5 text-xs text-emerald-50/70">
            Submitting an enquiry does not guarantee loan approval.
          </p>
        </div>
      </div>
    </section>
  );
}