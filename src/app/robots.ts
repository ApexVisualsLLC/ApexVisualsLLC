import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/* Search engines and AI search/answer crawlers are welcome: being read by them is how the
   business shows up in Google, Bing, ChatGPT, Claude, Perplexity and Apple results.
   Private areas (admin, API, client booking links) are kept out for everyone. */
const privatePaths = ["/admin", "/api/", "/book/"];

const namedCrawlers = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: namedCrawlers, allow: "/", disallow: privatePaths },
      { userAgent: "*", allow: "/", disallow: privatePaths },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
