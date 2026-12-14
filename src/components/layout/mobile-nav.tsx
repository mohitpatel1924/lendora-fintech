"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Logo } from "./logo";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className="size-10 rounded-xl"
            aria-label="Open navigation menu"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[min(85vw,360px)]"
      >
        <SheetHeader className="border-b border-border p-6">
          <SheetTitle className="sr-only">
            Navigation menu
          </SheetTitle>

          <SheetDescription className="sr-only">
            Explore Lendora website pages
          </SheetDescription>

          <div onClick={() => setOpen(false)}>
            <Logo />
          </div>
        </SheetHeader>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-2 p-6"
        >
          {siteConfig.navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <Button
            size="lg"
            className="mt-6 w-full"
            render={
              <Link
                href="/apply"
                onClick={() => setOpen(false)}
              />
            }
          >
            Apply Now
            <ArrowUpRight className="size-4" />
          </Button>
        </nav>

        <div className="mt-auto border-t border-border p-6">
          <p className="text-sm text-muted-foreground">
            Finance for growing businesses.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}