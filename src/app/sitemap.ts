import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    {
      path: "/",
      priority: 1,
      changeFrequency: "weekly",
    },
    {
      path: "/loans",
      priority: 0.9,
      changeFrequency: "weekly",
    },
    {
      path: "/apply",
      priority: 0.9,
      changeFrequency: "monthly",
    },
    {
      path: "/eligibility",
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      path: "/about",
      priority: 0.7,
      changeFrequency: "monthly",
    },
    {
      path: "/faq",
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      path: "/contact",
      priority: 0.7,
      changeFrequency: "monthly",
    },
  ] as const;

  return pages.map((page) => ({
    url: new URL(page.path, siteConfig.url).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}