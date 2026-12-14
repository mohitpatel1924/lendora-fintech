import {
  Zap,
  ShieldCheck,
  Store,
  SlidersHorizontal,
  Smartphone,
  MessageCircle,
} from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Simple application",
    description:
      "Share your business and financing requirements through a straightforward online enquiry.",
  },
  {
    icon: Store,
    title: "Built for small businesses",
    description:
      "Explore financing options relevant to shop owners and growing businesses.",
  },
  {
    icon: SlidersHorizontal,
    title: "Flexible requirements",
    description:
      "Tell us how much financing you need and what you plan to use it for.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-conscious",
    description:
      "Our enquiry form focuses on collecting information relevant to your request.",
  },
  {
    icon: Smartphone,
    title: "Apply from anywhere",
    description:
      "Access the website from your mobile, tablet or desktop.",
  },
  {
    icon: MessageCircle,
    title: "Clear communication",
    description:
      "Receive confirmation when your enquiry has been successfully submitted.",
  },
];

export function BenefitsSection() {
  return (
    <section className="section-spacing border-y border-border bg-(--surface)">
      <div className="site-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why Lendora
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Finance that understands
            <span className="brand-gradient-text block">
              your business.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-muted-foreground">
            A simpler digital experience for exploring your
            business financing needs.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="group card-shadow rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/50"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}