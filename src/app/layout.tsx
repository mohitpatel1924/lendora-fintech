import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { AppProvider } from "@/components/providers/app-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/config/site";

import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "Lendora | Finance for Growing Businesses",
    template: "%s | Lendora",
  },

  description:
    "Explore business financing options, estimate monthly repayments and submit an online financing enquiry with Lendora.",

  applicationName: "Lendora",

  keywords: [
    "business financing",
    "small business finance",
    "working capital",
    "business expansion",
    "equipment finance",
    "EMI calculator",
    "business loan enquiry",
  ],

  authors: [
    {
      name: "Lendora",
    },
  ],

  openGraph: {
    title: "Lendora | Finance for Growing Businesses",
    description:
      "Explore financing options designed around small business needs.",
    url: siteConfig.url,
    siteName: "Lendora",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Lendora | Finance for Growing Businesses",
    description:
      "Explore business financing and submit an online enquiry.",
  },

  robots: {
    index: true,
    follow: true,
  },

  category: "Finance",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <AppProvider>
         <a
         href="#main-content"
         className="sr-only z-100 rounded-lg bg-primary px-5 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
         Skip to main content
         </a>

          <div className="flex min-h-dvh flex-col">
            <Navbar />

            <main
             id="main-content"
             tabIndex={-1}
             className="flex-1"
            >
             {children}
            </main>

            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}