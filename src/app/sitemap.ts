import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getPublishedPosts } from "@/content/blog";
import { CA_COURTS, CA_HUB_PATH } from "@/lib/californiaCourts";

const ROUTES = [
  { path: "/", priority: 1 },
  { path: "/pricing", priority: 0.9 },
  { path: "/tutorials", priority: 0.7 },
  { path: "/utah-district-court-e-filing", priority: 0.7 },
  { path: "/utah-justice-court-e-filing", priority: 0.7 },
  { path: "/utah-e-filing-providers", priority: 0.7 },
  { path: CA_HUB_PATH, priority: 0.7 },
  ...CA_COURTS.map((c) => ({ path: c.path, priority: 0.6 })),
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/terms", priority: 0.2 },
  { path: "/privacy", priority: 0.2 },
  { path: "/accessibility", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));

  const posts = getPublishedPosts();
  if (posts.length === 0) return pages;

  return [
    ...pages,
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...posts.map(({ meta }) => ({
      url: `${SITE_URL}/blog/${meta.slug}`,
      lastModified: meta.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
