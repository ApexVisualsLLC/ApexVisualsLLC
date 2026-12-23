import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { posts } from "@/lib/posts";
import { workPhotos } from "@/lib/workPhotos";
import { hostedFilms } from "@/lib/videos";

/* Update a date when that page's content really changes; search engines trust lastmod
   only when it is accurate. */
const SITE_UPDATED = "2026-12-23";

const staticPages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/work", priority: 0.8, changeFrequency: "monthly" },
  { path: "/work/jellystone-zion", priority: 0.7, changeFrequency: "yearly" },
  { path: "/work/west-desert-karting", priority: 0.7, changeFrequency: "yearly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/areas/utah-county", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
  { path: "/policies", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPages.map((p) => ({
      url: `${site.url}${p.path}`,
      lastModified: SITE_UPDATED,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
      /* Points Google Images and Google Video at the portfolio. */
      ...(p.path === "/work"
        ? {
            images: workPhotos.map((photo) => `${site.url}${photo.src}`),
            videos: hostedFilms.map((film) => ({
              title: film.name,
              description: film.description,
              thumbnail_loc: `${site.url}${film.poster}`,
              content_loc: `${site.url}${film.src}`,
            })),
          }
        : {}),
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: p.published,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
