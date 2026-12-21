import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

const footerLinks = [
  {
    title: "Products",
    links: [
      { label: "Business Loans", href: "/loans" },
      { label: "Working Capital", href: "/loans#working-capital" },
      { label: "Loan Eligibility", href: "/eligibility" },
      { label: "Apply Now", href: "/apply" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-(--surface)">
      <div className="site-container">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />

            <p className="mt-5 max-w-xs text-sm leading-7 text-muted-foreground">
              Helping small business owners explore financing
              opportunities and take the next step towards
              business growth.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" />
              Privacy-conscious enquiry process
            </div>

            <Button
              variant="outline"
              className="mt-6"
              nativeButton={false}
              render={<Link href="/contact" />}
            >
              <Mail className="size-4" />
              Contact Us
              <ArrowUpRight className="size-4" />
            </Button>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h2 className="mb-5 text-sm font-semibold">
                {group.title}
              </h2>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border py-6">
          <p className="text-xs leading-6 text-muted-foreground">
            Loan enquiries are subject to eligibility assessment
            and applicable lending terms. Submitting an enquiry
            does not guarantee loan approval.
          </p>

          <div className="mt-5 flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>
             © 2026 Lendora. All rights reserved.
            </p>

            <p>Finance for growing businesses.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}