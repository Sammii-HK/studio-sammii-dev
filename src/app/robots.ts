import type { MetadataRoute } from "next";
import { siteContent } from "@/lib/content";

// Search and AI assistant crawlers are welcome: the site wants to be found and cited. API routes stay private.
const AI_AND_SEARCH = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      ...AI_AND_SEARCH.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/api/"] })),
    ],
    sitemap: `${siteContent.meta.url}/sitemap.xml`,
  };
}
