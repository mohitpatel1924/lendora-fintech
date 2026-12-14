interface PageHeaderProps {
  badge: string;
  title: string;
  highlight: string;
  description: string;
}

export function PageHeader({
  badge,
  title,
  highlight,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="grid-background absolute inset-0 -z-10 opacity-20"
      />

      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="site-container py-20 text-center sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          {badge}
        </p>

        <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          {title}
          <span className="brand-gradient-text block">
            {highlight}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  );
}
