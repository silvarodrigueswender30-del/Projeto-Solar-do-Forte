import type { Metadata } from "next";
import Link from "next/link";
import { ACCOMMODATIONS_DATA, RESORT_FACTS } from "../../config/facts.config";
import { FLAT_DETAIL_CARDS, MEDIA_SLOTS } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { ArrowUpRightIcon } from "../../components/ui/Icons";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "Flats com cozinha equipada em Ubatuba",
  description:
    "Conheça os flats de 20 m² do Solar do Forte, com cozinha equipada, piscina com hidro e área de lazer na Praia da Lagoinha.",
  alternates: { canonical: "/acomodacoes" },
};

export default function AcomodacoesPage() {
  const suites = ACCOMMODATIONS_DATA;

  return (
    <SubpageShell
      eyebrow={`${RESORT_FACTS.categoriaGoogle} · Flats de 20 m²`}
      title="Flats, cozinha e lazer na Lagoinha"
      lead="Flats para 2 a 4 pessoas com cozinha equipada, piscina com hidromassagem e áreas de convivência em Ubatuba."
      currentPath="/acomodacoes"
      breadcrumbName="Acomodações"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {suites.map((item) => {
          const media = MEDIA_SLOTS[item.mediaId];
          return (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-page)] transition hover:border-[var(--accent)]"
            >
              <div className="h-72 overflow-hidden bg-[var(--bg-dark)] sm:h-80">
                <MediaSlot
                  src={media.src}
                  srcSet={media.srcSet}
                  sizes="(max-width: 767px) 100vw, 50vw"
                  alt={media.alt}
                  placeholderLabel={media.placeholderLabel}
                  tone={media.tone}
                  focalPoint={media.focalPoint}
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {item.metragem} · {item.capacidade}
                </p>
                <h2 className="mt-1 font-display text-2xl font-medium text-[var(--text-primary)]">
                  {item.titulo}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                  {item.resumo}
                </p>
                <Link
                  href="/galeria"
                  className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--bg-dark)] px-5 py-2.5 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
                >
                  <span>Ver na galeria</span>
                  <ArrowUpRightIcon size={16} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <section aria-label="Detalhes internos dos flats" className="mt-16 border-t border-[var(--border-light)] pt-14">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Interior das unidades
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            Conforto prático dentro de cada flat
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FLAT_DETAIL_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-page)]"
            >
              <div className="h-64 overflow-hidden bg-[var(--bg-dark)]">
                <MediaSlot
                  src={card.src}
                  srcSet={card.srcSet}
                  sizes="(max-width: 767px) 100vw, 33vw"
                  alt={card.alt}
                  placeholderLabel={card.label}
                  tone={card.tone}
                  focalPoint={card.focalPoint}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {card.tag}
                </span>
                <h3 className="mt-1 font-display text-xl font-medium text-[var(--text-primary)]">
                  {card.title}
                </h3>
                {card.description && (
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </SubpageShell>
  );
}
