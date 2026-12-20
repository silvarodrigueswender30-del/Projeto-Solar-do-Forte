import type { Metadata } from "next";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { InlineBookingPanel } from "../../components/ui/InlineBookingPanel";
import { PhotoCarousel, type CarouselPhoto } from "../../components/ui/PhotoCarousel";

export const metadata: Metadata = {
  title: "Piscina com hidromassagem, café na cobertura e lazer | Solar do Forte",
  description:
    "Conheça toda a área de lazer do Solar do Forte na Praia da Lagoinha, Ubatuba: piscina ao ar livre com hidromassagem, cobertura para café da manhã, churrasqueiras, salão de jogos e jardim.",
  alternates: { canonical: "/lazer" },
  openGraph: {
    title: "Piscina, jardim e lazer na Lagoinha | Solar do Forte",
    description:
      "Piscina com hidromassagem dia e noite, terraço de café na cobertura, quiosques com churrasqueira e salão de jogos em Ubatuba.",
    url: "/lazer",
    type: "website",
  },
};

const LEISURE_CAROUSEL_PHOTOS: readonly CarouselPhoto[] = [
  {
    id: "piscina-por-do-sol",
    tag: "Piscina e solário",
    title: "Terraço da piscina ao pôr do sol",
    caption: "Espreguiçadeiras, mesas ao ar livre e fachada iluminada ao fim da tarde na Lagoinha.",
    src: "/media/fotos-site/piscina-terraco-por-do-sol.webp",
    srcSet:
      "/media/fotos-site/piscina-terraco-por-do-sol-800.webp 800w, /media/fotos-site/piscina-terraco-por-do-sol.webp 1600w",
    alt: "Terraço da piscina com espreguiçadeiras e fachada do Solar do Forte ao pôr do sol.",
    focalPoint: "54% 50%",
    tone: "2",
  },
  {
    id: "piscina-azul",
    tag: "Área externa",
    title: "Piscina ao ar livre com hidromassagem",
    caption: "Água cristalina, hidromassagem integrada, deck de madeira e palmeiras ao redor.",
    src: "/media/fotos-site/piscina-azul-quiosque.webp",
    srcSet:
      "/media/fotos-site/piscina-azul-quiosque-800.webp 800w, /media/fotos-site/piscina-azul-quiosque.webp 1600w",
    alt: "Piscina azul-turquesa com hidromassagem, deck de madeira e quiosque no jardim.",
    focalPoint: "52% 55%",
    tone: "2",
  },
  {
    id: "piscina-noite",
    tag: "Noite na Lagoinha",
    title: "Piscina e hidro iluminadas ao anoitecer",
    caption: "Iluminação subaquática e vista da serra sob o céu noturno de Ubatuba.",
    src: "/media/fotos-site/piscina-noite-luar.webp",
    srcSet:
      "/media/fotos-site/piscina-noite-luar-800.webp 800w, /media/fotos-site/piscina-noite-luar.webp 1600w",
    alt: "Piscina e hidromassagem iluminadas à noite com vista para a serra.",
    focalPoint: "52% 52%",
    tone: "3",
  },
  {
    id: "cafe-cobertura",
    tag: "Cobertura",
    title: "Terraço do café da manhã com vista verde",
    caption: "Salão avarandado no andar superior cercado pelas palmeiras e pela mata da região.",
    src: "/media/fotos-site/cafe-cobertura-terraco-mesas.webp",
    srcSet:
      "/media/fotos-site/cafe-cobertura-terraco-mesas-800.webp 800w, /media/fotos-site/cafe-cobertura-terraco-mesas.webp 1600w",
    alt: "Salão avarandado na cobertura com mesas postas para o café da manhã.",
    focalPoint: "50% 52%",
    tone: "1",
  },
  {
    id: "cafe-mesa",
    tag: "Manhãs no Solar",
    title: "Mesa de café da manhã self-service",
    caption: "Frutas frescas, pães, bolos, frios e bebidas para começar o dia com tranquilidade.",
    src: "/media/fotos-site/cafe-manha-mesa-cobertura.webp",
    srcSet:
      "/media/fotos-site/cafe-manha-mesa-cobertura-800.webp 800w, /media/fotos-site/cafe-manha-mesa-cobertura.webp 1600w",
    alt: "Mesa de café da manhã com frutas, pães, bolos e bebidas na cobertura.",
    focalPoint: "50% 54%",
    tone: "2",
  },
  {
    id: "quiosque-sape",
    tag: "Churrasqueira",
    title: "Quiosque de sapê no jardim",
    caption: "Espaço coberto com churrasqueira de alvenaria, bancada e mesa ao ar livre.",
    src: "/media/fotos-site/lazer-quiosque-churrasqueira.webp",
    srcSet:
      "/media/fotos-site/lazer-quiosque-churrasqueira-800.webp 800w, /media/fotos-site/lazer-quiosque-churrasqueira.webp 1600w",
    alt: "Quiosque de sapê iluminado com churrasqueira e mesa no jardim.",
    focalPoint: "50% 50%",
    tone: "3",
  },
  {
    id: "churrasqueira-balcao",
    tag: "Espaço gourmet",
    title: "Segunda área de churrasqueira com balcão",
    caption: "Bancada ampla com banquetas altas de madeira integrada ao gramado.",
    src: "/media/fotos-site/lazer-churrasqueira-balcao.webp",
    srcSet:
      "/media/fotos-site/lazer-churrasqueira-balcao-800.webp 800w, /media/fotos-site/lazer-churrasqueira-balcao.webp 1600w",
    alt: "Espaço gourmet coberto com churrasqueira, balcão e banquetas de madeira.",
    focalPoint: "50% 52%",
    tone: "1",
  },
  {
    id: "salao-jogos",
    tag: "Convivência",
    title: "Salão de jogos com sinuca e pingue-pongue",
    caption: "Área coberta e arejada aberta para o jardim, ideal para reunir família e amigos.",
    src: "/media/fotos-site/lazer-bilhar-pingue-pongue.webp",
    srcSet:
      "/media/fotos-site/lazer-bilhar-pingue-pongue-800.webp 800w, /media/fotos-site/lazer-bilhar-pingue-pongue.webp 1600w",
    alt: "Salão de jogos coberto com mesa de sinuca e mesa de pingue-pongue.",
    focalPoint: "50% 55%",
    tone: "3",
  },
  {
    id: "lounge-jardim",
    tag: "Descanso",
    title: "Lounge térreo e caminhos do jardim",
    caption: "Sofás de vime, pergolado e jardim arborizado para aproveitar fora da praia.",
    src: "/media/fotos-site/lazer-salao-jogos-convivencia.webp",
    srcSet:
      "/media/fotos-site/lazer-salao-jogos-convivencia-800.webp 800w, /media/fotos-site/lazer-salao-jogos-convivencia.webp 1600w",
    alt: "Lounge coberto com sofás de vime, mesas de madeira e jogos ao fundo.",
    focalPoint: "50% 54%",
    tone: "2",
  },
];

const LEISURE_SPACES = [
  {
    eyebrow: "Área externa",
    title: "Piscina ao ar livre com hidromassagem",
    description:
      "Cercada por palmeiras e voltada para a serra de Ubatuba, a piscina integra uma hidromassagem hexagonal, deck de madeira e solário com espreguiçadeiras. À noite, a iluminação subaquática mantém o clima acolhedor após o retorno da praia.",
    highlights: ["Piscina adulto", "Hidromassagem integrada", "Deck e espreguiçadeiras", "Iluminação noturna"],
  },
  {
    eyebrow: "Cobertura",
    title: "Espaço de café da manhã com vista verde",
    description:
      "No andar superior, o terraço coberto reúne mesas amplas e vista aberta para as árvores e montanhas da Lagoinha. O ambiente recebe o café da manhã self-service — consulte com a equipe as condições para o período da sua hospedagem.",
    highlights: ["Terraço avarandado", "Vista das palmeiras", "Ambiente ventilado", "Condições na reserva direta"],
  },
  {
    eyebrow: "Convivência ao ar livre",
    title: "Quiosques com churrasqueira no jardim",
    description:
      "A propriedade dispõe de duas áreas cobertas de churrasqueira — um quiosque de sapê no jardim e um espaço gourmet com balcão e banquetas — para quem gosta de preparar refeições ao ar livre com família e amigos.",
    highlights: ["Quiosque de sapê", "Espaço gourmet com balcão", "Mesas no jardim", "Acesso pelo gramado"],
  },
  {
    eyebrow: "Lazer coberto",
    title: "Salão de jogos, lounge e sala de TV",
    description:
      "Nos fins de tarde ou em dias de chuva no litoral, o salão coberto oferece mesa de sinuca, pingue-pongue, sofás de vime no lounge e sala de TV compartilhada, tudo integrado ao jardim arborizado.",
    highlights: ["Mesa de sinuca", "Pingue-pongue", "Lounge com sofás", "Sala de TV"],
  },
] as const;

export default function LazerPage() {
  return (
    <SubpageShell
      eyebrow="Solar do Forte · Lazer e convivência"
      title="Piscina com hidro, cobertura e lazer no jardim"
      lead="Uma estrutura pensada para prolongar o descanso além da praia: piscina iluminada com hidromassagem, terraço na cobertura, churrasqueiras, salão de jogos e áreas verdes."
      currentPath="/lazer"
      breadcrumbName="Lazer"
      hideHeaderCtas
      heroBadges={["Piscina com hidromassagem", "Café na cobertura", "2 áreas de churrasqueira", "Salão de jogos"]}
      heroMedia={{
        src: "/media/fotos-site/piscina-terraco-por-do-sol.webp",
        srcSet:
          "/media/fotos-site/piscina-terraco-por-do-sol-800.webp 800w, /media/fotos-site/piscina-terraco-por-do-sol.webp 1600w",
        alt: "Piscina com hidromassagem, espreguiçadeiras e fachada do Solar do Forte ao pôr do sol.",
        focalPoint: "54% 50%",
        tone: "2",
      }}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Coluna principal estilo Booking.com */}
        <div className="space-y-10 lg:col-span-8">
          <section aria-label="Galeria de fotos da área de lazer">
            <PhotoCarousel
              photos={LEISURE_CAROUSEL_PHOTOS}
              ariaLabel="Carrossel de fotos da piscina, cobertura, churrasqueiras e salão de jogos"
            />
          </section>

          <section className="space-y-6 border-t border-[var(--border-light)] pt-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                Estrutura compartilhada
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                Cada espaço pensado para o ritmo da sua viagem
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {LEISURE_SPACES.map((space) => (
                <article
                  key={space.title}
                  className="flex flex-col justify-between rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      {space.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-[var(--text-primary)]">
                      {space.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {space.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-light)] pt-4">
                    {space.highlights.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full bg-[var(--bg-page)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Resumo de convivência */}
          <section className="rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
              Ambiente familiar entre o mar e a Mata Atlântica
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Todo o complexo de lazer fica integrado aos jardins do Solar do Forte, com acesso
              fácil a partir dos flats e estacionamento na propriedade. Fale com a equipe pelo
              painel ao lado para tirar dúvidas sobre o uso das churrasqueiras, horários da piscina
              e café da manhã na cobertura.
            </p>
          </section>
        </div>

        {/* Coluna lateral fixa: Painel de agendamento */}
        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <InlineBookingPanel
            contextLabel="Estadia com acesso completo ao lazer no Solar do Forte"
            sourceSection="lazer_booking_panel"
          />
        </div>
      </div>
    </SubpageShell>
  );
}
