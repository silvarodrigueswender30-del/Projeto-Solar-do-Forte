import type { Metadata } from "next";
import Link from "next/link";
import { buildOmnibeesUrl, buildWhatsAppUrl } from "../../config/booking.config";
import { RESORT_FACTS, WEDDING_DETAILS } from "../../config/facts.config";
import { MEDIA_SLOTS } from "../../config/media.config";
import { ArrowUpRightIcon, CheckIcon } from "../../components/ui/Icons";
import { MediaSlot } from "../../components/ui/MediaSlot";
import { EditorialFooter } from "../../components/sections/EditorialFooter";
import { InternalHeader } from "../../components/layout/InternalHeader";
import { WeddingHeroVideo } from "../../components/casamentos/WeddingHeroVideo";
import { WeddingFilmEmbed } from "../../components/casamentos/WeddingFilmEmbed";
import { WeddingGalleryTabs } from "../../components/casamentos/WeddingGalleryTabs";
import { WeddingQuoteForm } from "../../components/casamentos/WeddingQuoteForm";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://itamambuca.com.br";

export const metadata: Metadata = {
  title: "Casamentos na Praia em Ubatuba e Eventos | Itamambuca Eco Resort",
  description:
    "Destination Wedding pé na areia em Itamambuca: cerimônia no deck frente ao mar, festa no Espaço Taioba para até 300 convidados e 76 apartamentos.",
  alternates: { canonical: "/casamentos-e-eventos" },
  openGraph: {
    title: "Casamentos na Praia em Ubatuba | Itamambuca Eco Resort",
    description:
      "Cerimônia no deck de frente para a Praia de Itamambuca, recepção no Espaço Taioba para até 300 convidados e hospedagem nos 76 apartamentos do resort.",
    images: ["/media/casamentos/card-deck-casamento-1600.avif"],
  },
};

export default function CasamentosEventosPage() {
  const editorialDeck = MEDIA_SLOTS["wedding-editorial-deck"];
  const editorialTaioba = MEDIA_SLOTS["wedding-editorial-taioba"];
  const editorialReserva = MEDIA_SLOTS["wedding-editorial-reserva"];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Casamentos e Eventos",
        item: `${SITE_URL}/casamentos-e-eventos`,
      },
    ],
  };

  const venueSchema = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: "Espaço Taioba e Deck Frente ao Mar — Itamambuca Eco Resort",
    url: `${SITE_URL}/casamentos-e-eventos`,
    telephone: RESORT_FACTS.telefoneE164,
    email: RESORT_FACTS.emailEventos,
    maximumAttendeeCapacity: RESORT_FACTS.capacidadeCasamentosTaioba,
    address: {
      "@type": "PostalAddress",
      streetAddress: "R. Manoel Soares da Silva, 755 - Praia de Itamambuca",
      addressLocality: "Ubatuba",
      addressRegion: "SP",
      postalCode: "11696-406",
      addressCountry: "BR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueSchema) }}
      />

      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        {/* Cabecalho consistente com as demais rotas internas */}
        <InternalHeader currentPath="/casamentos-e-eventos" ctaVariant="orcamento" />

        <main id="conteudo-principal">
          {/* 1. Hero Full-Bleed com Video Oficial */}
          <WeddingHeroVideo />

          {/* 2. Conteudo Completo de Casamentos e Eventos */}
          <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:py-20">
            {/* Bloco A — Destination Wedding (Resort Reservado) */}
            <section
              id="casamentos"
              aria-label="Destination Wedding em Itamambuca"
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  {WEDDING_DETAILS.sections.destination.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                  {WEDDING_DETAILS.sections.destination.title}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  {WEDDING_DETAILS.sections.destination.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden rounded-[24px] border border-[var(--border-light)] lg:col-span-6">
                <div className="relative h-[320px] sm:h-[400px]">
                  <MediaSlot
                    src={editorialDeck.src}
                    srcSet={editorialDeck.srcSet}
                    sizes={editorialDeck.sizes}
                    alt={editorialDeck.alt}
                    placeholderLabel={editorialDeck.placeholderLabel}
                    tone={editorialDeck.tone}
                    focalPoint={editorialDeck.focalPoint}
                  />
                </div>
              </div>
            </section>

            {/* Bloco B — A Festa no Espaco Taioba (ate 300 convidados) */}
            <section
              id="espaco-taioba"
              aria-label="Estrutura do Espaço Taioba para recepção"
              className="mt-14 grid grid-cols-1 items-center gap-8 rounded-[28px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:mt-20 lg:grid-cols-12 lg:gap-12"
            >
              <div className="order-2 overflow-hidden rounded-[22px] lg:order-1 lg:col-span-6">
                <div className="relative h-[340px] sm:h-[420px]">
                  <MediaSlot
                    src={editorialTaioba.src}
                    srcSet={editorialTaioba.srcSet}
                    sizes={editorialTaioba.sizes}
                    alt={editorialTaioba.alt}
                    placeholderLabel={editorialTaioba.placeholderLabel}
                    tone={editorialTaioba.tone}
                    focalPoint={editorialTaioba.focalPoint}
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  {WEDDING_DETAILS.sections.taioba.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                  {WEDDING_DETAILS.sections.taioba.title}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  {WEDDING_DETAILS.sections.taioba.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <ul className="mt-6 space-y-2.5 border-t border-[var(--border-light)] pt-5 text-sm font-medium text-[var(--text-primary)]">
                  {WEDDING_DETAILS.sections.taioba.infraChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-page)] text-[var(--accent)]">
                        <CheckIcon size={13} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Bloco C — Filme Oficial de Casamento */}
            <WeddingFilmEmbed />

            {/* Bloco D — Hospedagem nos 76 Apartamentos + Espacos Adicionais */}
            <section
              id="hospedagem-e-espacos"
              aria-label="Hospedagem para convidados e espaços para eventos"
              className="grid grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  {WEDDING_DETAILS.sections.lodging.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                  {WEDDING_DETAILS.sections.lodging.title}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  {WEDDING_DETAILS.sections.lodging.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Link
                    href="/acomodacoes/suite-luxo"
                    className="inline-flex min-h-11 items-center rounded-full border border-[var(--ita-color-border-primary)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--ita-color-bg-surface-secondary)]"
                  >
                    Suíte Luxo · 40 m²
                  </Link>
                  <Link
                    href="/acomodacoes/bangalo"
                    className="inline-flex min-h-11 items-center rounded-full border border-[var(--ita-color-border-primary)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--ita-color-bg-surface-secondary)]"
                  >
                    Bangalô · 45 m²
                  </Link>
                  <Link
                    href="/acomodacoes/suite-master"
                    className="inline-flex min-h-11 items-center rounded-full border border-[var(--ita-color-border-primary)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--ita-color-bg-surface-secondary)]"
                  >
                    Suíte Master · 46 m²
                  </Link>
                  <Link
                    href="/spa-armazen"
                    className="inline-flex min-h-11 items-center rounded-full border border-[var(--ita-color-border-primary)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--ita-color-bg-surface-secondary)]"
                  >
                    SPA ArmaZen
                  </Link>
                  <a
                    href={buildOmnibeesUrl({ sourceSection: "casamentos_hospedagem" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--ita-color-bg-fill-primary)] px-4 py-2 text-xs font-semibold text-[var(--ita-color-text-on-primary)]"
                  >
                    <span>Consultar tarifas Omnibees</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-[24px] border border-[var(--border-light)] lg:col-span-6">
                <div className="relative h-[340px] sm:h-[420px]">
                  <MediaSlot
                    src={editorialReserva.src}
                    srcSet={editorialReserva.srcSet}
                    sizes={editorialReserva.sizes}
                    alt={editorialReserva.alt}
                    placeholderLabel={editorialReserva.placeholderLabel}
                    tone={editorialReserva.tone}
                    focalPoint={editorialReserva.focalPoint}
                  />
                </div>
              </div>
            </section>

            {/* Outros Espacos de Eventos (F23) */}
            <section
              id="eventos"
              aria-label="Outros espaços para eventos sociais e corporativos"
              className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
            >
              {WEDDING_DETAILS.otherSpaces.map((sp) => (
                <article
                  key={sp.name}
                  className="rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                    Espaço para Eventos
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium text-[var(--text-primary)]">
                    {sp.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {sp.summary}
                  </p>
                </article>
              ))}
            </section>

            {/* Bloco E — Galeria Real (Cerimonias | Recepcao dos Convidados) */}
            <WeddingGalleryTabs />

            {/* Bloco F — Formulario Real de Orcamento */}
            <WeddingQuoteForm />

            {/* Atalho direto para atendimento humano */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[var(--border-light)] bg-[var(--bg-page)] px-6 py-4 text-sm">
              <p className="text-[var(--text-secondary)]">
                Prefere conversar direto com a equipe antes de enviar os dados?
              </p>
              <a
                href={buildWhatsAppUrl(
                  "Olá. Gostaria de falar com a equipe de Casamentos e Eventos do Itamambuca Eco Resort."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                Abrir WhatsApp {RESORT_FACTS.telefoneExibicao} →
              </a>
            </div>
          </div>
        </main>

        <EditorialFooter />
      </div>
    </>
  );
}
