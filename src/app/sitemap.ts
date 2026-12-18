import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.solardoforte.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/acomodacoes",
    "/lazer",
    "/galeria",
    "/localizacao",
    "/faq",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date("2026-12-12"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/acomodacoes/") ? 0.85 : 0.8,
  }));
}
