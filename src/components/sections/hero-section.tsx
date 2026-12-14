"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Store,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { FinancePreview } from "./finance-preview";

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="grid-background absolute inset-0 -z-10 opacity-20"
      />

      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 -z-10 size-500px rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="site-container grid min-h-700px items-center gap-16 py-20 lg:grid-cols-2 lg:py-28">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-primary sm:text-sm">
            <Sparkles className="size-4" />
            A smarter way to explore business finance
          </div>

          <h1 className="mt-8 text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
            Small business.
            <span className="brand-gradient-text block">
              Big ambitions.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg">
            Your business deserves room to grow. Explore
            financing options designed around the everyday
            needs of small shop owners and entrepreneurs.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="brand-shadow h-13 rounded-xl px-7"
              nativeButton={false}
              render={<Link href="/apply" />}
            >
              Start Your Enquiry
              <ArrowUpRight className="size-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-13 rounded-xl px-7"
              nativeButton={false}
              render={<Link href="/loans" />}
            >
              Explore Loans
              <ArrowRight className="size-4" />
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" />
              Privacy-conscious process
            </div>

            <div className="flex items-center gap-2">
              <Store className="size-4 text-primary" />
              Small business focused
            </div>
          </div>
        </motion.div>

        <FinancePreview />
      </div>
    </section>
  );
}