import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Itamambuca Eco Resort",
    short_name: "Itamambuca",
    description:
      "Hotel 4 estrelas pé na areia na Praia de Itamambuca, Ubatuba - SP, em 100.000 m² de Mata Atlântica.",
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
