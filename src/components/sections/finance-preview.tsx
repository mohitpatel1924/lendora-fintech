"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Wallet,
  TrendingUp,
  Store,
  CheckCircle2,
} from "lucide-react";

const chartData = [28, 42, 35, 58, 49, 72, 64, 85, 76, 96];

export function FinancePreview() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.7 }}
      className="relative mx-auto w-full max-w-lg"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="card-shadow relative rounded-3xl border border-border bg-card p-5 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Wallet className="size-6" />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Business overview
              </p>

              <p className="text-xs text-muted-foreground">
                Illustrative preview
              </p>
            </div>
          </div>

          <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Demo
          </div>
        </div>

        <div className="mt-8">
          <p className="text-sm text-muted-foreground">
            Example financing amount
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold tracking-tight sm:text-4xl">
              ₹2,50,000
            </span>

            <ArrowUpRight className="size-5 text-primary" />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-8 flex h-32 items-end gap-2 sm:h-40 sm:gap-3"
        >
          {chartData.map((height, index) => (
            <motion.div
              key={index}
              initial={reducedMotion ? false : { height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : index * 0.06,
              }}
              className="brand-gradient flex-1 rounded-t-md opacity-80"
            />
          ))}
        </div>

        <div className="mt-5 flex justify-between text-xs text-muted-foreground">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border bg-background p-4">
            <Store className="size-5 text-primary" />

            <p className="mt-3 text-xs text-muted-foreground">
              Designed for
            </p>

            <p className="mt-1 text-sm font-semibold">
              Small businesses
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-4">
            <TrendingUp className="size-5 text-primary" />

            <p className="mt-3 text-xs text-muted-foreground">
              Loan purpose
            </p>

            <p className="mt-1 text-sm font-semibold">
              Business growth
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl bg-primary/10 p-3 text-sm text-primary">
          <CheckCircle2 className="size-4 shrink-0" />
          Simple three-step enquiry
        </div>
      </div>
    </motion.div>
  );
}