import type { Metadata } from "next";
import { RESORT_FACTS } from "../../config/facts.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { ArrowUpRightIcon, MapPinIcon } from "../../components/ui/Icons";

export const metadata: Metadata = {
  title: "Localização — Praia de Itamambuca, Ubatuba - SP",
  description: `Endereço oficial do ${RESORT_FACTS.nome}: ${RESORT_FACTS.enderecoCompleto} (${RESORT_FACTS.rodoviaReferencia}). Telefone ${RESORT_FACTS.telefoneExibicao}.`,
  alternates: { canonical: "/localizacao" },
};

export default function LocalizacaoPage() {
  return (
    <SubpageShell
      eyebrow="Litoral Norte de São Paulo"
      title="Como chegar à Praia de Itamambuca"
      lead={`No ${RESORT_FACTS.rodoviaReferencia}, entre os ${RESORT_FACTS.areaReservaFormatada} de Mata Atlântica, o Rio Itamambuca e o mar.`}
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
              <dt className="font-semibold text-[var(--text-primary)]">Acesso rodoviário</dt>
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
            <div>
              <dt className="font-semibold text-[var(--text-primary)]">Coordenadas</dt>
              <dd>
                {RESORT_FACTS.geo.lat}, {RESORT_FACTS.geo.lng}
              </dd>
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
          className="flex min-h-[360px] items-center justify-center rounded-[24px] bg-[var(--bg-dark)] p-8 text-center text-[var(--text-inverse)] lg:col-span-7"
        >
          <div className="max-w-md space-y-3">
            <MapPinIcon size={36} className="mx-auto text-[var(--accent-on-dark)]" />
            <h3 className="font-display text-2xl font-medium">Praia de Itamambuca · Ubatuba</h3>
            <p className="text-base leading-relaxed text-[var(--text-inverse-muted)]">
              O resort faz divisa natural com o Rio Itamambuca e tem passagem direta à faixa de
              areia, com o Deck Maria Mulata de frente para o mar.
            </p>
          </div>
        </div>
      </div>
    </SubpageShell>
  );
}
