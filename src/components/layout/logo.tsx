import Link from "next/link";
import { TrendingUp } from "lucide-react";

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5"
      aria-label="Lendora home"
    >
      <div className="brand-gradient brand-shadow flex size-10 items-center justify-center rounded-xl text-white dark:text-primary-foreground">
        <TrendingUp className="size-6" strokeWidth={2.5} />
      </div>

      <span className="text-2xl font-bold tracking-tight">
        Lendora<span className="text-primary">.</span>
      </span>
    </Link>
  );
}