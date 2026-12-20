import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Solar do Forte Flats",
    short_name: "Solar do Forte",
    description: "Flats de 20 m² com cozinha equipada e piscina com hidromassagem na Praia da Lagoinha, Ubatuba.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F1E5",
    theme_color: "#183F3E",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
