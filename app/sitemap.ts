import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/menu", "/events", "/gallery", "/about", "/contact", "/privacy", "/accessibility"].map((p) => ({
    url: SITE.url + p,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
