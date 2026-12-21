import type { Metadata } from "next";
import {
  Target,
  Eye,
  HeartHandshake,
  Store,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { CTASection } from "@/components/sections/cta-section";
import { createMetadata } from "@/lib/seo/metadata";
export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about Lendora's approach to making business financing information accessible to small business owners.",
  path: "/about",
});

const values = [
  {
    icon: Store,
    title: "Business first",
    description:
      "Focus on the everyday requirements of small business owners.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "Communicate financing information clearly and responsibly.",
  },
  {
    icon: Lightbulb,
    title: "Simplicity",
    description:
      "Reduce unnecessary complexity through thoughtful digital experiences.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Lendora"
        title="Supporting businesses."
        highlight="Encouraging ambitions."
        description="A digital financing enquiry experience designed around the needs of small businesses and entrepreneurs."
      />

      <section className="site-container section-spacing">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Our purpose
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              Small businesses deserve
              <span className="brand-gradient-text block">
                bigger opportunities.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-muted-foreground">
              Running a business comes with everyday
              challenges. From managing inventory to expanding
              operations, access to clear financing information
              can help business owners plan their next steps.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              Lendora aims to simplify the initial financing
              enquiry through a responsive, accessible and
              easy-to-understand digital experience.
            </p>
          </div>

          <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-card p-12 text-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-primary/5"
            />

            <HeartHandshake
              className="mx-auto size-32 text-primary"
              strokeWidth={1}
            />

            <h3 className="mt-8 text-2xl font-semibold">
              Built around your ambitions
            </h3>

            <p className="mt-4 leading-7 text-muted-foreground">
              A simpler starting point for your business
              financing journey.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-border bg-card p-8">
            <Target className="size-10 text-primary" />

            <h2 className="mt-6 text-2xl font-semibold">
              Our mission
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Make the business financing enquiry process
              easier to understand and more accessible.
            </p>
          </article>

          <article className="rounded-3xl border border-border bg-card p-8">
            <Eye className="size-10 text-primary" />

            <h2 className="mt-6 text-2xl font-semibold">
              Our vision
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Create a digital experience where small business
              owners can confidently explore financing
              opportunities.
            </p>
          </article>
        </div>
      </section>

      <section className="section-spacing border-y border-border bg-(--surface)">
        <div className="site-container">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-5xl">
            What we value
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-2xl border border-border bg-card p-7"
                >
                  <Icon className="size-8 text-primary" />

                  <h3 className="mt-5 text-xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-3 leading-7 text-muted-foreground">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="pt-20">
        <CTASection />
      </div>
    </>
  );
}