import type { Metadata } from "next";
import { GALLERY_CARDS } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "Galeria do Solar do Forte",
  description: "Fotos dos flats, da cozinha equipada, do terraço de café da manhã, da piscina e dos espaços de lazer do Solar do Forte na Praia da Lagoinha, Ubatuba.",
  alternates: { canonical: "/galeria" },
};

export default function GaleriaPage() {
  return (
    <SubpageShell
      eyebrow="Solar do Forte · Ubatuba"
      title="Ambientes entre o jardim e a piscina"
      lead="Conheça os flats, a cozinha equipada, a cobertura, a área de lazer e a piscina do Solar do Forte na Praia da Lagoinha."
      currentPath="/galeria"
      breadcrumbName="Galeria"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_CARDS.map((item) => (
          <figure
            key={item.title}
            className="group relative h-80 overflow-hidden rounded-[20px] bg-[var(--bg-dark)]"
          >
            <MediaSlot
              src={item.src}
              srcSet={item.srcSet}
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              alt={item.alt}
              placeholderLabel={item.label}
              tone={item.tone}
              focalPoint={item.focalPoint}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/82 via-black/38 to-transparent p-5 text-[var(--text-inverse)]">
              <span className="block text-sm text-[var(--text-inverse-muted)]">{item.tag}</span>
              <span className="font-display text-xl font-medium">{item.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </SubpageShell>
  );
}
