import type { MetadataRoute } from "next";

const BASE = "https://michaelqklein.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/piano-teacher",
    "/grade-5-theory",
    "/about",
    "/reviews",
    "/lessons/faq",
    "/cancellation-policy",
    "/contact",
  ].map((path) => ({ url: `${BASE}${path}` }));
}
