import type { Metadata } from "next";
import Link from "next/link";
import {
  MessageSquare,
  CircleHelp,
  ClipboardList,
  ArrowUpRight,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo/metadata";
export const metadata = createMetadata({
  title: "Contact and Support",
  description:
    "Find information and support for your Lendora business financing enquiry.",
  path: "/contact",
});

const supportOptions = [
  {
    icon: ClipboardList,
    title: "Financing enquiries",
    description:
      "Share your business requirements through our online enquiry form.",
    href: "/apply",
    action: "Start Enquiry",
  },
  {
    icon: CircleHelp,
    title: "Frequently asked questions",
    description:
      "Find answers to common financing and eligibility questions.",
    href: "/faq",
    action: "Explore FAQs",
  },
  {
    icon: MessageSquare,
    title: "Eligibility information",
    description:
      "Understand what information you may need to prepare.",
    href: "/eligibility",
    action: "View Eligibility",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Contact and support"
        title="How can we"
        highlight="help your business?"
        description="Find the right information for your business financing journey."
      />

      <section className="site-container section-spacing">
        <div className="grid gap-6 md:grid-cols-3">
          {supportOptions.map((option) => {
            const Icon = option.icon;

            return (
              <article
                key={option.title}
                className="card-shadow flex flex-col rounded-3xl border border-border bg-card p-8"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-7" />
                </div>

                <h2 className="mt-6 text-xl font-semibold">
                  {option.title}
                </h2>

                <p className="mt-4 flex-1 leading-7 text-muted-foreground">
                  {option.description}
                </p>

                <Button
                  variant="outline"
                  className="mt-7 w-full rounded-xl"
                  nativeButton={false}
                  render={<Link href={option.href} />}
                >
                  {option.action}
                  <ArrowUpRight className="size-4" />
                </Button>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}