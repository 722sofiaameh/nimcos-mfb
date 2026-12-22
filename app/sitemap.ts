import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = [
  "",
  "/personal",
  "/security",
  "/about",
  "/faq",
  "/contact",
  "/fees",
  "/complaints",
  "/privacy",
  "/terms",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.website}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
