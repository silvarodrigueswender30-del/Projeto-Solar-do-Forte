import type { Metadata } from "next";
import { RESORT_FACTS } from "../../config/facts.config";
import { buildWhatsAppUrl } from "../../config/booking.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { BrandLocationMap } from "../../components/ui/BrandLocationMap";
import { ArrowUpRightIcon, MapPinIcon } from "../../components/ui/Icons";
import { InlineBookingPanel } from "../../components/ui/InlineBookingPanel";
import { PhotoCarousel, type CarouselPhoto } from "../../components/ui/PhotoCarousel";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.solardoforte.com.br";

export const metadata: Metadata = {
  title: "Localização na Praia da Lagoinha, Ubatuba | Como chegar ao Solar do Forte",
  description:
    "Veja como chegar ao Solar do Forte na Rua dos Cravos, 139 (Acesso Condomínio Samola), Praia da Lagoinha, sul de Ubatuba - SP. Mapa interativo, rotas e praias próximas como Sapê, Maranduba e Trilha das 7 Praias.",
  keywords: [
    "Solar do Forte Ubatuba localização",
    "onde ficar Praia da Lagoinha Ubatuba",
    "flats Praia da Lagoinha",
    "Rua dos Cravos 139 Lagoinha Ubatuba",
    "Condomínio Samola Ubatuba",
    "praias próximas à Praia da Lagoinha",
    "sul de Ubatuba hospedagem",
  ],
  alternates: { canonical: "/localizacao" },
  openGraph: {
    title: "Localização na Praia da Lagoinha, Ubatuba | Solar do Forte",
    description:
      "Mapa interativo, como chegar pela Rodovia Rio-Santos e guia das praias próximas ao Solar do Forte no sul de Ubatuba.",
    url: `${SITE_URL}/localizacao`,
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/media/fotos-site/vista-aerea-solar-mata-atlantica.webp",
        width: 1600,
        height: 1067,
        alt: "Vista aérea do Solar do Forte cercado pela Mata Atlântica na Praia da Lagoinha, Ubatuba.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Localização na Praia da Lagoinha, Ubatuba | Solar do Forte",
    description:
      "Mapa interativo, endereço oficial e praias próximas ao Solar do Forte no sul de Ubatuba.",
  },
};

const LOCATION_CAROUSEL_PHOTOS: readonly CarouselPhoto[] = [
  {
    id: "vista-aerea",
    tag: "Sul de Ubatuba",
    title: "Solar do Forte cercado pela Mata Atlântica",
    caption: "Localização elevada e tranquila na região da Praia da Lagoinha, com acesso pelo Condomínio Samola.",
    src: "/media/fotos-site/vista-aerea-solar-mata-atlantica.webp",
    srcSet:
      "/media/fotos-site/vista-aerea-solar-mata-atlantica-800.webp 800w, /media/fotos-site/vista-aerea-solar-mata-atlantica.webp 1600w",
    alt: "Vista aérea do Solar do Forte cercado pelo verde da Mata Atlântica na Praia da Lagoinha, Ubatuba.",
    focalPoint: "54% 52%",
    tone: "1",
  },
  {
    id: "praia-lagoinha-acesso",
    tag: "Praia da Lagoinha",
    title: "Acesso à faixa de areia da Lagoinha",
    caption: "Mar geralmente calmo, águas rasas e extensa faixa de areia procurada por famílias.",
    src: "/media/fotos-site/card-praia-1.webp",
    srcSet:
      "/media/fotos-site/card-praia-1-720.webp 720w, /media/fotos-site/card-praia-1.webp 1080w",
    alt: "Acesso de madeira voltado para a faixa de areia e o mar da Praia da Lagoinha.",
    focalPoint: "50% 50%",
    tone: "2",
  },
  {
    id: "praias-preservadas",
    tag: "Costa preservada",
    title: "Praias vizinhas entre a serra e o mar",
    caption: "A partir da Lagoinha é fácil explorar outras enseadas preservadas do sul de Ubatuba.",
    src: "/media/fotos-site/card-praia-2.webp",
    srcSet:
      "/media/fotos-site/card-praia-2-720.webp 720w, /media/fotos-site/card-praia-2.webp 1080w",
    alt: "Enseada cercada pela Mata Atlântica no sul de Ubatuba.",
    focalPoint: "50% 50%",
    tone: "2",
  },
  {
    id: "terraco-vista-mar",
    tag: "Vista da propriedade",
    title: "Solário com vista para a serra e o mar",
    caption: "Paisagem aberta do terraço do Solar do Forte voltada para a enseada da Lagoinha.",
    src: "/media/fotos-site/terraco-solario-vista-mar.webp",
    srcSet:
      "/media/fotos-site/terraco-solario-vista-mar-800.webp 800w, /media/fotos-site/terraco-solario-vista-mar.webp 1600w",
    alt: "Terraço elevado com espreguiçadeiras e vista para a serra e o mar da Lagoinha.",
    focalPoint: "48% 54%",
    tone: "3",
  },
  {
    id: "enseada-noite",
    tag: "Fim de tarde",
    title: "Enseada da Lagoinha ao anoitecer",
    caption: "Atmosfera serena no litoral norte paulista após o pôr do sol.",
    src: "/media/fotos-site/enseada-lagoinha-noite.webp",
    srcSet:
      "/media/fotos-site/enseada-lagoinha-noite-800.webp 800w, /media/fotos-site/enseada-lagoinha-noite.webp 1600w",
    alt: "Vista noturna da enseada da Praia da Lagoinha em Ubatuba.",
    focalPoint: "50% 50%",
    tone: "3",
  },
];

const NEARBY_BEACHES = [
  {
    name: "Praia da Lagoinha",
    tag: "Praia da pousada",
    profile: "Mar calmo · Famílias e crianças",
    description:
      "A poucos minutos a pé do Solar do Forte, a Lagoinha é conhecida pelo mar manso, águas rasas e longa faixa de areia firme — ideal para caminhadas, banho tranquilo e dias em família.",
  },
  {
    name: "Praia do Sapê",
    tag: "Vizinha imediata",
    profile: "Continuação da orla · Quiosques e caminhada",
    description:
      "Ligada diretamente à Lagoinha pela mesma enseada, a Praia do Sapê oferece trechos com ondas um pouco mais animadas, quiosques à beira-mar e uma boa faixa de areia para esportes.",
  },
  {
    name: "Praia da Maranduba",
    tag: "Região sul",
    profile: "Infraestrutura completa · Restaurantes e passeios",
    description:
      "Logo ao sul do Sapê, concentra boa oferta de restaurantes, mercados, farmácias e passeios náuticos para ilhas próximas, facilitando a rotina durante a estadia.",
  },
  {
    name: "Praia do Oeste e Trilha das 7 Praias",
    tag: "Natureza preservada",
    profile: "Trilha costeira · Enseadas intocadas",
    description:
      "Do canto esquerdo da Lagoinha parte o acesso à famosa Trilha das 7 Praias, que passa por enseadas preservadas como Praia do Oeste, Praia do Peres, Praia do Bonete e Praia Grande do Bonete.",
  },
] as const;

const LOCATION_FAQS = [
  {
    q: "Qual é o endereço oficial do Solar do Forte em Ubatuba?",
    a: "O Solar do Forte fica na Rua dos Cravos, 139, com acesso pelo Condomínio Samola, na Praia da Lagoinha, região sul de Ubatuba - SP, CEP 11682-430.",
  },
  {
    q: "Como chegar vindo de São Paulo ou do Vale do Paraíba?",
    a: "O trajeto principal segue pela Rodovia dos Tamoios (SP-099) até Caraguatatuba e depois pela Rodovia Rio-Santos (BR-101) sentido norte até a Praia da Lagoinha, ou pela Rodovia Oswaldo Cruz (SP-125) até Ubatuba seguindo ao sul pela BR-101.",
  },
  {
    q: "Quais praias ficam próximas ao Solar do Forte?",
    a: "Além da Praia da Lagoinha, a poucos minutos a pé, estão próximas a Praia do Sapê, a Praia da Maranduba e o acesso à Trilha das 7 Praias (Praia do Oeste, Peres e Bonete).",
  },
  {
    q: "O Solar do Forte possui estacionamento?",
    a: "Sim, há estacionamento na propriedade para maior praticidade de quem chega de carro pela Rodovia Rio-Santos.",
  },
] as const;

export default function LocalizacaoPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LodgingBusiness",
        "@id": `${SITE_URL}/#lodging`,
        name: RESORT_FACTS.nome,
        url: SITE_URL,
        telephone: RESORT_FACTS.telefoneE164,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: RESORT_FACTS.telefoneE164,
            contactType: "reservations",
            availableLanguage: ["Portuguese"],
          },
          {
            "@type": "ContactPoint",
            telephone: RESORT_FACTS.telefoneSecundarioE164,
            contactType: "customer service",
            availableLanguage: ["Portuguese"],
          },
        ],
        email: RESORT_FACTS.emailReservas,
        image: `${SITE_URL}/media/fotos-site/vista-aerea-solar-mata-atlantica.webp`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Rua dos Cravos, 139 — Acesso Condomínio Samola",
          addressLocality: "Ubatuba",
          addressRegion: "SP",
          postalCode: "11682-430",
          addressCountry: "BR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -23.51978,
          longitude: -45.20776,
        },
        hasMap: RESORT_FACTS.redesSociais.googleMaps,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.7",
          reviewCount: RESORT_FACTS.googleAvaliacoes,
          bestRating: "5",
        },
        sameAs: [RESORT_FACTS.redesSociais.instagram],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/localizacao#faq`,
        mainEntity: LOCATION_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SubpageShell
        eyebrow="Litoral Norte de São Paulo · Sul de Ubatuba"
        title="Localização na Praia da Lagoinha e praias próximas"
        lead="No acesso tranquilo do Condomínio Samola, a poucos minutos a pé da Praia da Lagoinha e com acesso rápido às principais praias e trilhas do sul de Ubatuba."
        currentPath="/localizacao"
        breadcrumbName="Localização"
        hideHeaderCtas
        heroBadges={[
          "Praia da Lagoinha · Ubatuba",
          "Rua dos Cravos, 139",
          "Acesso Condomínio Samola",
          "Estacionamento na propriedade",
        ]}
        heroMedia={{
          src: "/media/fotos-site/vista-aerea-solar-mata-atlantica.webp",
          srcSet:
            "/media/fotos-site/vista-aerea-solar-mata-atlantica-800.webp 800w, /media/fotos-site/vista-aerea-solar-mata-atlantica.webp 1600w",
          alt: "Vista aérea do Solar do Forte cercado pela Mata Atlântica na Praia da Lagoinha, Ubatuba.",
          focalPoint: "52% 48%",
          tone: "1",
        }}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Coluna principal */}
          <div className="space-y-12 lg:col-span-8">
            {/* Mapa interativo real da marca */}
            <section aria-label="Mapa interativo da região da Praia da Lagoinha">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    Mapa interativo
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                    Explore o entorno do Solar do Forte
                  </h2>
                </div>
                <a
                  href={RESORT_FACTS.redesSociais.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--bg-dark)] px-5 py-2.5 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
                >
                  <MapPinIcon size={16} />
                  <span>Abrir rota no Google Maps</span>
                  <ArrowUpRightIcon size={15} />
                </a>
              </div>

              <BrandLocationMap showPoiButtons heightClassName="min-h-[400px] lg:min-h-[460px]" />
            </section>

            {/* Endereço oficial e rotas */}
            <section
              aria-label="Endereço oficial e como chegar"
              className="grid grid-cols-1 gap-6 border-t border-[var(--border-light)] pt-8 md:grid-cols-2"
            >
              <div className="rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  Endereço oficial
                </p>
                <h2 className="mt-1 font-display text-2xl font-medium text-[var(--text-primary)]">
                  Onde estamos
                </h2>
                <dl className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
                  <div>
                    <dt className="font-semibold text-[var(--text-primary)]">Endereço</dt>
                    <dd>{RESORT_FACTS.enderecoCompleto}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--text-primary)]">Referência de acesso</dt>
                    <dd>{RESORT_FACTS.rodoviaReferencia}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--text-primary)]">Telefones e WhatsApp</dt>
                    <dd className="mt-1 flex flex-col gap-1">
                      <a
                        href={buildWhatsAppUrl(undefined, "primary")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--text-primary)] underline-offset-2 hover:underline"
                      >
                        {RESORT_FACTS.telefoneExibicao} (WhatsApp 1)
                      </a>
                      <a
                        href={buildWhatsAppUrl(undefined, "secondary")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--text-primary)] underline-offset-2 hover:underline"
                      >
                        {RESORT_FACTS.telefoneSecundarioExibicao} (WhatsApp 2)
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--text-primary)]">E-mail de reservas</dt>
                    <dd>{RESORT_FACTS.emailReservas}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  Como chegar
                </p>
                <h2 className="mt-1 font-display text-2xl font-medium text-[var(--text-primary)]">
                  Principais acessos rodoviários
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <li>
                    <strong className="text-[var(--text-primary)]">Vindo de São Paulo / Tamoios:</strong>{" "}
                    desça a Serra pela Rodovia dos Tamoios (SP-099) até Caraguatatuba e siga para o
                    norte pela Rodovia Rio-Santos (BR-101) até a entrada da Praia da Lagoinha.
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">Vindo do Vale / Oswaldo Cruz:</strong>{" "}
                    siga pela SP-125 até Ubatuba e percorra a BR-101 sentido sul até a Praia da
                    Lagoinha, acessando pelo Condomínio Samola.
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">Vindo do Rio / Paraty:</strong>{" "}
                    siga pela Rodovia Rio-Santos (BR-101) sentido sul atravessando o centro de
                    Ubatuba até a região da Lagoinha.
                  </li>
                </ul>
              </div>
            </section>

            {/* Outras praias próximas */}
            <section
              aria-label="Outras praias próximas ao Solar do Forte"
              className="space-y-6 border-t border-[var(--border-light)] pt-8"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  Roteiro no sul de Ubatuba
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                  Outras praias próximas ao Solar do Forte
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                  Ficar na Praia da Lagoinha coloca você em um ponto estratégico do sul de Ubatuba,
                  combinando mar calmo para famílias, boa estrutura de bairro e trilhas para praias
                  preservadas da Mata Atlântica.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {NEARBY_BEACHES.map((beach) => (
                  <article
                    key={beach.name}
                    className="rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      {beach.tag}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-medium text-[var(--text-primary)]">
                      {beach.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--verde-mar-profundo)]">
                      {beach.profile}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {beach.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Galeria / Carrossel da região */}
            <section
              aria-label="Fotos da localização e das praias da região"
              className="space-y-4 border-t border-[var(--border-light)] pt-8"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  Entorno e paisagem
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                  Lagoinha, serra e vista do Solar do Forte
                </h2>
              </div>
              <PhotoCarousel
                photos={LOCATION_CAROUSEL_PHOTOS}
                ariaLabel="Carrossel de fotos da localização e praias próximas"
              />
            </section>

            {/* Perguntas frequentes de localização (SEO + utilidade) */}
            <section
              aria-label="Perguntas frequentes sobre localização e acesso"
              className="space-y-4 border-t border-[var(--border-light)] pt-8"
            >
              <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
                Dúvidas frequentes sobre a localização
              </h2>
              <div className="space-y-3">
                {LOCATION_FAQS.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-[18px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-5"
                  >
                    <summary className="cursor-pointer list-none font-display text-base font-medium text-[var(--text-primary)]">
                      {item.q}
                    </summary>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Coluna lateral fixa: Painel de agendamento */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <InlineBookingPanel
              contextLabel="Estadia na Praia da Lagoinha no Solar do Forte"
              sourceSection="localizacao_booking_panel"
            />
          </div>
        </div>
      </SubpageShell>
    </>
  );
}
