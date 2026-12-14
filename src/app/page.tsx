import { ArrowUpRight, ShieldCheck, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="min-h-screen">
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
          Explore flexible financing designed around the needs
          of small business owners.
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
      </section>
    </main>
  );
}