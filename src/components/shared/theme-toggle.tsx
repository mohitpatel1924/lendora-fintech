"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="relative size-10 rounded-full"
      aria-label="Toggle light and dark mode"
      title="Toggle theme"
    >
      <Sun
        aria-hidden="true"
        className="size-5 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0"
      />

      <Moon
        aria-hidden="true"
        className="absolute size-5 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100"
      />
    </Button>
  );
}