export const siteConfig = {
  name: "Lendora",
  tagline: "Finance for growing businesses",
  description:
    "Explore flexible business financing and submit an online loan enquiry with Lendora.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Loan Products", href: "/loans" },
    { label: "Eligibility", href: "/eligibility" },
    { label: "About Us", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  bookingUrl: "/apply",
} as const;