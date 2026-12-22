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
    "/politica-de-privacidade",
    "/termos-de-uso",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/acomodacoes" || route === "/localizacao" ? 0.9 : 0.75,
  }));
}
