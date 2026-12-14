import {
  ArrowUpRight,
  ShieldCheck,
  Wallet,
  Landmark,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ToastPreview } from "@/components/shared/toast-preview";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-border">
        <div className="site-container flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Landmark className="size-5" />
            </div>

            <span className="text-xl font-semibold tracking-tight">
              Lendora
            </span>
          </div>

          <ThemeToggle />
        </div>
      </header>

      <section className="site-container section-spacing">
        <Badge variant="secondary">
          Lendora Design System
        </Badge>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
          Finance for
          <span className="brand-gradient-text block">
            growing businesses.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Explore flexible financing designed around the
          needs of small business owners.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button size="lg">
            Apply Now
            <ArrowUpRight className="size-4" />
          </Button>

          <Button size="lg" variant="outline">
            Explore Loans
          </Button>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          <Card className="card-shadow p-6">
            <Wallet className="size-8 text-primary" />

            <h2 className="mt-4 text-xl font-semibold">
              Business Financing
            </h2>

            <p className="mt-2 text-muted-foreground">
              Explore financing options for your business needs.
            </p>
          </Card>

          <Card className="card-shadow p-6">
            <ShieldCheck className="size-8 text-primary" />

            <h2 className="mt-4 text-xl font-semibold">
              Simple Enquiry Process
            </h2>

            <p className="mt-2 text-muted-foreground">
              Submit your loan requirements in three easy steps.
            </p>
          </Card>
        </div>

        <div className="mt-12">
          <h2 className="mb-5 text-xl font-semibold">
            Notification Preview
          </h2>

          <ToastPreview />
        </div>
      </section>
    </main>
  );
}