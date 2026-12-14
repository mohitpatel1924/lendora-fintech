"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "./theme-provider";
import { QueryProvider } from "./query-provider";
import { Toaster } from "@/components/ui/sonner";

export function AppProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="lendora-theme"
    >
      <QueryProvider>
        {children}

        <Toaster
          position="top-right"
          richColors
          closeButton
        />
      </QueryProvider>
    </ThemeProvider>
  );
}