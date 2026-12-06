import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://gabrielgonzalez.dev";
  const routes = [
    "",
    "/acerca",
    "/experiencia",
    "/ingenieria",
    "/servicios",
    "/cv",
  ];

  return routes.map((route, index) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-06"),
    changeFrequency: "monthly",
    priority: index === 0 ? 1 : 0.85,
  }));
}
