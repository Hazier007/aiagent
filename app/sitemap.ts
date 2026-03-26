import { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

const routes = [
  "",
  "/services",
  "/use-cases",
  "/comparison",
  "/trust",
  "/contact",
  "/blog",
  "/scan",
  "/intake",
  "/workflow"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteConfig.domain}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7
  }));
}
