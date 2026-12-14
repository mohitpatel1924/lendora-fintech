import Link from "next/link";
import {
  Wallet,
  TrendingUp,
  Wrench,
  Check,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { loanProducts } from "@/config/loan-products";

const productIcons = {
  "working-capital": Wallet,
  "business-expansion": TrendingUp,
  "equipment-finance": Wrench,
};

export function LoanProducts() {
  return (
    <section className="section-spacing">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our solutions
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Financing for every
            <span className="brand-gradient-text block">
              business ambition.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-muted-foreground">
            Explore financing options based on your business
            requirements and future plans.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loanProducts.map((product) => {
            const Icon = productIcons[product.id];

            return (
              <article
                key={product.id}
                id={product.id}
                className="card-shadow group flex scroll-mt-28 flex-col rounded-3xl border border-border bg-card p-7 transition-colors hover:border-primary/50"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-7" />
                  </div>

                  <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                    {product.category}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-semibold">
                  {product.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {product.description}
                </p>

                <ul className="my-7 flex-1 space-y-4">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm"
                    >
                      <Check className="size-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full rounded-xl"
                  nativeButton={false}
                  render={
                    <Link
                      href={`/apply?product=${product.id}`}
                    />
                  }
                >
                  Explore Financing
                  <ArrowUpRight className="size-4" />
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}