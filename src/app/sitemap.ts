import type { MetadataRoute } from "next";
import { siteContent } from "@/lib/content";
import { disciplines } from "@/lib/studio";
import { caseStudies } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteContent.meta.url;
  const paths = [
    "/",
    "/services",
    ...disciplines.map((d) => `/services/${d.slug}`),
    "/websites",
    "/agencies",
    "/work",
    ...caseStudies.map((s) => `/work/${s.slug}`),
    "/app-review-rescue",
    "/app-review-rescue/decoder",
    "/about",
    "/contact",
    "/privacy",
  ];
  const lastModified = new Date();
  return paths.map((path) => ({ lastModified, url: `${base}${path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8 }));
}
