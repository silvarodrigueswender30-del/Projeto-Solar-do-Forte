import type { Metadata } from "next";
import { MOSAIC_CARDS } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "Galeria de Fotos e Espaços",
  description:
    "Galeria de espaços e paisagens do Itamambuca Eco Resort: Praia de Itamambuca, Rio Itamambuca, suítes, bangalôs, SPA ArmaZen, Restaurante Taioba e piscinas.",
  alternates: { canonical: "/galeria" },
};

export default function GaleriaPage() {
  const photos = MOSAIC_CARDS.filter((c) => c.size !== "cta");
  return (
    <SubpageShell
      eyebrow="Acervo do Resort"
      title="Galeria de paisagens e ambientes"
      lead="Mapeamento completo dos espaços do Itamambuca Eco Resort conectado ao catálogo central de mídia do projeto."
      currentPath="/galeria"
      breadcrumbName="Galeria"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((item) => (
          <figure
            key={item.title}
            className="relative h-80 overflow-hidden rounded-[20px] bg-[var(--bg-dark)]"
          >
            <MediaSlot
              alt={`${item.title} — Itamambuca Eco Resort`}
              placeholderLabel={item.label}
              tone={item.tone}
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-[var(--text-inverse)]">
              <span className="block text-sm text-[var(--text-inverse-muted)]">{item.tag}</span>
              <span className="font-display text-xl font-medium">{item.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </SubpageShell>
  );
}
