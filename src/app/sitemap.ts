import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const routes = ["", "/about", "/services", "/why-us", "/contact", "/privacy-policy"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-19T00:00:00.000Z"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
