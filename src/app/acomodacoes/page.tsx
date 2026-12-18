import type { Metadata } from "next";
import Link from "next/link";
import { ACCOMMODATIONS_DATA, RESORT_FACTS, SECONDARY_LODGING } from "../../config/facts.config";
import { MEDIA_SLOTS } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { ArrowUpRightIcon } from "../../components/ui/Icons";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "Acomodações: Suítes, Bangalôs, Hostel e Camping",
  description:
    "Conheça os 76 apartamentos do Itamambuca Eco Resort em Ubatuba: Suíte Luxo (40 m²), Bangalô (45 m²), Suíte Master (46 m² e casal 36 m²), Hostel e Camping.",
  alternates: { canonical: "/acomodacoes" },
};

export default function AcomodacoesPage() {
  const suites = ACCOMMODATIONS_DATA.filter((a) => a.categoria === "hotel");

  return (
    <SubpageShell
      eyebrow={`${RESORT_FACTS.categoriaGoogle} · ${RESORT_FACTS.totalApartamentosHotel} Apartamentos`}
      title="Suítes e bangalôs voltados para a mata"
      lead="Três categorias de hotelaria dentro de 100.000 m² de Mata Atlântica, com varandas arborizadas a poucos passos da Praia de Itamambuca."
      currentPath="/acomodacoes"
      breadcrumbName="Acomodações"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {suites.map((item) => {
          const media = MEDIA_SLOTS[item.mediaId];
          return (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-page)] transition hover:border-[var(--accent)]"
            >
              <div className="h-72 overflow-hidden bg-[var(--bg-dark)]">
                <MediaSlot
                  src={media.src}
                  srcSet={media.srcSet}
                  sizes="(max-width: 767px) 100vw, 33vw"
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
                <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
                  Configuração: {item.camas}
                </p>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--bg-dark)] px-5 py-2.5 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
                >
                  <span>Ver suíte, fotos e reservar</span>
                  <ArrowUpRightIcon size={16} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <section
        id="outras-opcoes"
        data-surface="dark"
        className="mt-14 rounded-[24px] bg-[var(--bg-dark)] p-8 text-[var(--text-inverse)] lg:p-12"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
          Modalidades complementares no complexo
        </p>
        <h2 className="mt-2 font-display text-3xl font-medium">
          Hostel e Camping em Itamambuca
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SECONDARY_LODGING.map((opt) => (
            <div
              key={opt.id}
              className="rounded-[18px] border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-6"
            >
              <h3 className="font-display text-xl font-medium text-[var(--text-inverse)]">
                {opt.titulo}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent-on-dark)]">
                {opt.subtitulo}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-inverse-muted)]">
                {opt.descricao}
              </p>
            </div>
          ))}
        </div>
      </section>
    </SubpageShell>
  );
}
