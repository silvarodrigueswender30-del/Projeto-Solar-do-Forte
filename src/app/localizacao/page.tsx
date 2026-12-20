import type { Metadata } from "next";
import { RESORT_FACTS } from "../../config/facts.config";
import { MEDIA_SLOTS } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { ArrowUpRightIcon, MapPinIcon } from "../../components/ui/Icons";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "Localização na Praia da Lagoinha, Ubatuba",
  description: `Endereço oficial do ${RESORT_FACTS.nome}: ${RESORT_FACTS.enderecoCompleto} (${RESORT_FACTS.rodoviaReferencia}). Telefone ${RESORT_FACTS.telefoneExibicao}.`,
  alternates: { canonical: "/localizacao" },
};

export default function LocalizacaoPage() {
  const locMedia = MEDIA_SLOTS["localizacao-card"];

  return (
    <SubpageShell
      eyebrow="Litoral Norte de São Paulo"
      title="Como chegar à Praia da Lagoinha"
      lead={`O Solar do Forte fica no ${RESORT_FACTS.rodoviaReferencia}, em Ubatuba.`}
      currentPath="/localizacao"
      breadcrumbName="Localização"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-8 lg:col-span-5">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Endereço e canais oficiais
          </h2>
          <dl className="mt-5 space-y-4 text-base text-[var(--text-secondary)]">
            <div>
              <dt className="font-semibold text-[var(--text-primary)]">Endereço</dt>
              <dd>{RESORT_FACTS.enderecoCompleto}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--text-primary)]">Referência de acesso</dt>
              <dd>{RESORT_FACTS.rodoviaReferencia}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--text-primary)]">Telefone e WhatsApp</dt>
              <dd>{RESORT_FACTS.telefoneExibicao}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--text-primary)]">E-mail de reservas</dt>
              <dd>{RESORT_FACTS.emailReservas}</dd>
            </div>
          </dl>
          <a
            href={RESORT_FACTS.redesSociais.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--bg-dark)] px-6 py-3 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
          >
            <MapPinIcon size={17} />
            <span>Traçar rota no Google Maps</span>
            <ArrowUpRightIcon size={16} />
          </a>
        </div>

        <div
          data-surface="dark"
          className="relative flex min-h-[360px] items-end overflow-hidden rounded-[24px] bg-[var(--bg-dark)] p-8 text-[var(--text-inverse)] lg:col-span-7"
        >
          <div className="absolute inset-0">
            <MediaSlot
              src={locMedia.src}
              srcSet={locMedia.srcSet}
              sizes="(max-width: 1023px) 100vw, 58vw"
              alt={locMedia.alt}
              placeholderLabel={locMedia.placeholderLabel}
              tone={locMedia.tone}
              focalPoint={locMedia.focalPoint}
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/42 to-black/15"
          />
          <div className="relative z-10 max-w-md space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
              <MapPinIcon size={16} />
              <span>Sul de Ubatuba</span>
            </span>
            <h3 className="font-display text-2xl font-medium sm:text-3xl">Praia da Lagoinha · Ubatuba</h3>
            <p className="text-base leading-relaxed text-[var(--text-inverse-muted)]">
              Consulte a rota até a Rua dos Cravos, 139 pelo acesso do Condomínio Samola.
            </p>
          </div>
        </div>
      </div>
    </SubpageShell>
  );
}
