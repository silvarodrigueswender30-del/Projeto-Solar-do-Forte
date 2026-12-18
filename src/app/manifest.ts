import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Solar do Forte",
    short_name: "Solar do Forte",
    description: "Flats com cozinha equipada e piscina na Praia da Lagoinha, Ubatuba.",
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
    ],
  };
}
