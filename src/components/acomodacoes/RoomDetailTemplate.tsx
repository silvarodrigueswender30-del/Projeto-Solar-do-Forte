import React from "react";
import Link from "next/link";
import { ACCOMMODATIONS_DATA, RESORT_FACTS, ROOM_DETAILS } from "../../config/facts.config";
import { MEDIA_SLOTS, ROOM_GALLERIES } from "../../config/media.config";
import { SubpageShell } from "../layout/SubpageShell";
import { ArrowUpRightIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";
import { RoomInteractiveSection } from "./RoomInteractiveSection";

interface RoomDetailTemplateProps {
  slug: "suite-luxo" | "bangalo" | "suite-master";
}

export function RoomDetailTemplate({ slug }: RoomDetailTemplateProps) {
  const spec = ROOM_DETAILS[slug];
  const cover = MEDIA_SLOTS[slug];
  const primaryPhotos = ROOM_GALLERIES[slug];
  const variantPhotos = spec.variante ? ROOM_GALLERIES[spec.variante.id] : undefined;
  const otherRooms = ACCOMMODATIONS_DATA.filter(
    (item) => item.categoria === "hotel" && item.id !== slug
  );

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://itamambuca.com.br";
  const roomSchema = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: `${spec.titulo} — ${RESORT_FACTS.nome}`,
    description: spec.descricaoCompleta,
    url: `${siteUrl}/acomodacoes/${slug}`,
    image: cover.src ? `${siteUrl}${cover.src}` : undefined,
    floorSize: {
      "@type": "QuantitativeValue",
      value: parseInt(spec.metragem, 10),
      unitCode: "MTK",
    },
    occupancy: {
      "@type": "QuantitativeValue",
      maxValue: spec.maxGuests,
    },
    amenityFeature: spec.comodidades.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  };

  return (
    <SubpageShell
      eyebrow={spec.eyebrow}
      title={spec.titulo}
      lead={spec.lead}
      currentPath={`/acomodacoes/${slug}`}
      breadcrumbName={spec.titulo}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roomSchema) }}
      />

      {/* Foto de destaque da acomodacao */}
      <div className="mb-12 h-[320px] overflow-hidden rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-dark)] sm:h-[460px] lg:h-[520px]">
        <MediaSlot
          src={cover.src}
          srcSet={cover.srcSet}
          sizes="(max-width: 767px) 100vw, 1400px"
          alt={cover.alt}
          placeholderLabel={cover.placeholderLabel}
          tone={cover.tone}
          focalPoint={cover.focalPoint}
          priority
        />
      </div>

      <RoomInteractiveSection
        spec={spec}
        primaryPhotos={primaryPhotos}
        variantPhotos={variantPhotos}
      />

      {/* Navegacao para outras acomodacoes */}
      <section aria-label="Outras categorias de hospedagem" className="mt-16 border-t border-[var(--border-light)] pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Compare outras plantas
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
              Outras suítes e bangalôs do resort
            </h2>
          </div>
          <Link
            href="/acomodacoes"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-dark)] hover:text-[var(--text-inverse)]"
          >
            <span>Ver todas as acomodações</span>
            <ArrowUpRightIcon size={16} />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {otherRooms.map((item) => {
            const media = MEDIA_SLOTS[item.mediaId];
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group relative flex flex-col overflow-hidden rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-surface)] transition hover:border-[var(--accent)]"
              >
                <div className="h-64 overflow-hidden bg-[var(--bg-dark)]">
                  <MediaSlot
                    src={media.src}
                    srcSet={media.srcSet}
                    sizes="(max-width: 767px) 100vw, 50vw"
                    alt={media.alt}
                    placeholderLabel={media.placeholderLabel}
                    tone={media.tone}
                    focalPoint={media.focalPoint}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-6">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {item.metragem} · {item.capacidade}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-[var(--text-primary)]">
                      {item.titulo}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bg-dark)] text-[var(--text-inverse)] transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px]">
                    <ArrowUpRightIcon size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </SubpageShell>
  );
}
