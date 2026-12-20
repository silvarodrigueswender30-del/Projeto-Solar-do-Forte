import type { Metadata } from "next";
import { GALLERY_CARDS } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { MediaSlot } from "../../components/ui/MediaSlot";
import { PhotoCarousel, type CarouselPhoto } from "../../components/ui/PhotoCarousel";

export const metadata: Metadata = {
  title: "Galeria de fotos do Solar do Forte | Praia da Lagoinha, Ubatuba",
  description:
    "Fotos reais dos flats de 20 m², cozinha equipada, terraço de café da manhã na cobertura, piscina com hidromassagem e espaços de lazer do Solar do Forte em Ubatuba.",
  alternates: { canonical: "/galeria" },
};

const GALLERY_CAROUSEL_PHOTOS: readonly CarouselPhoto[] = GALLERY_CARDS.map((item, idx) => ({
  id: `galeria-${idx}`,
  tag: item.tag,
  title: item.title,
  src: item.src,
  srcSet: item.srcSet,
  alt: item.alt,
  focalPoint: item.focalPoint,
  tone: item.tone,
}));

export default function GaleriaPage() {
  return (
    <SubpageShell
      eyebrow="Solar do Forte · Ubatuba"
      title="Ambientes entre o jardim e a piscina"
      lead="Navegue pelas fotos reais dos flats de 20 m², da cozinha equipada, da cobertura, da piscina com hidromassagem e dos espaços de lazer na Praia da Lagoinha."
      currentPath="/galeria"
      breadcrumbName="Galeria"
      heroMedia={{
        src: "/media/fotos-site/piscina-fachada-jardim.webp",
        srcSet:
          "/media/fotos-site/piscina-fachada-jardim-800.webp 800w, /media/fotos-site/piscina-fachada-jardim.webp 1600w",
        alt: "Piscina, hidromassagem, jardim tropical e fachada dos flats do Solar do Forte.",
        focalPoint: "55% 50%",
        tone: "1",
      }}
    >
      <section aria-label="Carrossel em destaque da galeria" className="mb-14">
        <PhotoCarousel
          photos={GALLERY_CAROUSEL_PHOTOS}
          ariaLabel="Carrossel completo de fotos do Solar do Forte"
        />
      </section>

      <section aria-label="Todas as fotos do Solar do Forte">
        <h2 className="mb-6 font-display text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
          Todos os ambientes ({GALLERY_CARDS.length} fotos)
        </h2>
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
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(20,14,10,0.82)] via-[rgba(20,14,10,0.38)] to-transparent p-5 text-[var(--text-inverse)]">
                <span className="block text-sm text-[var(--text-inverse-muted)]">{item.tag}</span>
                <span className="font-display text-xl font-medium">{item.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </SubpageShell>
  );
}
