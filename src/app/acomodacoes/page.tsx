import type { Metadata } from "next";
import { RESORT_FACTS } from "../../config/facts.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { InlineBookingPanel } from "../../components/ui/InlineBookingPanel";
import { PhotoCarousel, type CarouselPhoto } from "../../components/ui/PhotoCarousel";

export const metadata: Metadata = {
  title: "Flats de 20 m² com cozinha equipada em Ubatuba | Solar do Forte",
  description:
    "Conheça os flats de 20 m² do Solar do Forte na Praia da Lagoinha, Ubatuba. Acomodações para 2 a 4 pessoas com cama de casal e solteiro, cozinha equipada, ar-condicionado e sacada.",
  alternates: { canonical: "/acomodacoes" },
  openGraph: {
    title: "Flats de 20 m² com cozinha equipada na Lagoinha | Solar do Forte",
    description:
      "Flats para 2 a 4 pessoas com cozinha completa, ar-condicionado, sacada, Wi-Fi e piscina com hidromassagem em Ubatuba.",
    url: "/acomodacoes",
    type: "website",
  },
};

const FLAT_CAROUSEL_PHOTOS: readonly CarouselPhoto[] = [
  {
    id: "flat-sacada",
    tag: "Dormitório e vista",
    title: "Quarto climatizado com sacada aberta para a Lagoinha",
    caption: "Cama de casal, ar-condicionado split, iluminação natural e acesso à varanda.",
    src: "/media/fotos-site/flat-quarto-sacada-vista-mar.webp",
    srcSet:
      "/media/fotos-site/flat-quarto-sacada-vista-mar-800.webp 800w, /media/fotos-site/flat-quarto-sacada-vista-mar.webp 1600w",
    alt: "Dormitório do flat com cama de casal, ar-condicionado e sacada aberta com vista para a Praia da Lagoinha.",
    focalPoint: "56% 52%",
    tone: "2",
  },
  {
    id: "flat-dia",
    tag: "Luz natural",
    title: "Dormitório para 2 a 4 pessoas durante o dia",
    caption: "Configuração prática com cama de casal e cama de solteiro no mesmo ambiente.",
    src: "/media/fotos-site/card-quarto-dia.webp",
    srcSet:
      "/media/fotos-site/card-quarto-dia-720.webp 720w, /media/fotos-site/card-quarto-dia.webp 1080w",
    alt: "Dormitório do flat de 20 m² iluminado pela luz natural com cama de casal e cama de solteiro.",
    focalPoint: "50% 50%",
    tone: "2",
  },
  {
    id: "flat-noite",
    tag: "Clima de descanso",
    title: "Iluminação aconchegante ao anoitecer",
    caption: "Ambiente tranquilo e climatizado para descansar depois de um dia nas praias do sul de Ubatuba.",
    src: "/media/fotos-site/card-quarto-noite.webp",
    srcSet:
      "/media/fotos-site/card-quarto-noite-720.webp 720w, /media/fotos-site/card-quarto-noite.webp 1080w",
    alt: "Dormitório do flat iluminado à noite com clima acolhedor.",
    focalPoint: "50% 50%",
    tone: "3",
  },
  {
    id: "flat-cozinha",
    tag: "Autonomia completa",
    title: "Cozinha equipada dentro do flat",
    caption: "Fogão com forno, geladeira, cafeteira, pia, armários e mesa com cadeiras.",
    src: "/media/fotos-site/flat-cozinha-equipada.webp",
    srcSet:
      "/media/fotos-site/flat-cozinha-equipada-800.webp 800w, /media/fotos-site/flat-cozinha-equipada.webp 1600w",
    alt: "Cozinha equipada do flat com geladeira, fogão com forno, pia, armários e mesa de refeições.",
    focalPoint: "48% 52%",
    tone: "1",
  },
  {
    id: "flat-integracao",
    tag: "Planta de 20 m²",
    title: "Integração prática entre quarto e cozinha",
    caption: "Circulação funcional pensada para casais e famílias que buscam liberdade na viagem.",
    src: "/media/fotos-site/flat-integracao-quarto-cozinha.webp",
    srcSet:
      "/media/fotos-site/flat-integracao-quarto-cozinha-800.webp 800w, /media/fotos-site/flat-integracao-quarto-cozinha.webp 1600w",
    alt: "Vista interna do flat mostrando a integração do dormitório com a cozinha equipada.",
    focalPoint: "52% 52%",
    tone: "1",
  },
  {
    id: "flat-dormitorio",
    tag: "Configuração familiar",
    title: "Camas de casal e solteiro com armário",
    caption: "Espaço organizado para bagagens e descanso confortável para até quatro hóspedes.",
    src: "/media/fotos-site/flat-dormitorio-casal-solteiro.webp",
    srcSet:
      "/media/fotos-site/flat-dormitorio-casal-solteiro-800.webp 800w, /media/fotos-site/flat-dormitorio-casal-solteiro.webp 1600w",
    alt: "Dormitório do flat com camas de casal e solteiro e armário.",
    focalPoint: "56% 52%",
    tone: "2",
  },
  {
    id: "flat-banheiro",
    tag: "Privacidade",
    title: "Banheiro privativo em cada unidade",
    caption: "Banheiro individual com pia, espelho com armário e acabamento claro.",
    src: "/media/fotos-site/flat-banheiro-privativo.webp",
    srcSet:
      "/media/fotos-site/flat-banheiro-privativo-800.webp 800w, /media/fotos-site/flat-banheiro-privativo.webp 1600w",
    alt: "Banheiro privativo do flat com pia, espelho e armário.",
    focalPoint: "54% 52%",
    tone: "3",
  },
];

const FLAT_HIGHLIGHTS = [
  { label: "Metragem", value: "20 m²" },
  { label: "Capacidade", value: "2 a 4 pessoas" },
  { label: "Camas", value: "Casal + solteiro" },
  { label: "Cozinha", value: "Completa no flat" },
] as const;

const AMENITY_GROUPS = [
  {
    title: "Dormitório e conforto",
    items: [
      "Cama de casal e cama de solteiro",
      "Ar-condicionado split",
      "Armário para organização de roupas e bagagens",
      "Sacada / varanda privativa",
      "Televisão no quarto",
    ],
  },
  {
    title: "Cozinha equipada",
    items: [
      "Fogão e forno",
      "Geladeira",
      "Cafeteira",
      "Pia, bancada e armários",
      "Utensílios básicos para preparo de refeições",
    ],
  },
  {
    title: "Banheiro e conectividade",
    items: [
      "Banheiro privativo em cada unidade",
      "Wi-Fi gratuito na propriedade",
      "Estacionamento na propriedade",
      "Acesso livre à piscina com hidromassagem",
      "Acesso ao jardim, churrasqueiras e salão de jogos",
    ],
  },
] as const;

export default function AcomodacoesPage() {
  return (
    <SubpageShell
      eyebrow={`${RESORT_FACTS.categoriaGoogle} · Praia da Lagoinha, Ubatuba`}
      title="Flats de 20 m² com cozinha equipada e sacada"
      lead="Unidades pensadas para casais e famílias de 2 a 4 pessoas que valorizam conforto, autonomia para preparar refeições e acesso direto à piscina com hidromassagem."
      currentPath="/acomodacoes"
      breadcrumbName="Acomodações"
      hideHeaderCtas
      heroBadges={["20 m² privativos", "2 a 4 pessoas", "Cozinha equipada", "Ar-condicionado e sacada"]}
      heroMedia={{
        src: "/media/fotos-site/flat-quarto-sacada-vista-mar.webp",
        srcSet:
          "/media/fotos-site/flat-quarto-sacada-vista-mar-800.webp 800w, /media/fotos-site/flat-quarto-sacada-vista-mar.webp 1600w",
        alt: "Dormitório do flat de 20 m² no Solar do Forte com cama de casal e sacada aberta para a Lagoinha.",
        focalPoint: "56% 48%",
        tone: "2",
      }}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Coluna principal estilo Booking.com */}
        <div className="space-y-10 lg:col-span-8">
          {/* Galeria / Carrossel moderno de todas as fotos dos flats */}
          <section aria-label="Galeria de fotos dos flats">
            <PhotoCarousel
              photos={FLAT_CAROUSEL_PHOTOS}
              ariaLabel="Carrossel de fotos internas dos flats de 20 m²"
            />
          </section>

          {/* Barra de especificações rápidas */}
          <section
            aria-label="Resumo técnico do flat"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {FLAT_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-[18px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-lg font-medium text-[var(--text-primary)]">
                  {item.value}
                </p>
              </div>
            ))}
          </section>

          {/* Descrição editorial completa */}
          <section className="space-y-4 border-t border-[var(--border-light)] pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Sobre a acomodação
            </p>
            <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              Autonomia de flat com estrutura completa de lazer
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Os flats do Solar do Forte têm 20 m² bem distribuídos para receber de 2 a 4 hóspedes
              com praticidade. A planta reúne dormitório climatizado com cama de casal e cama de
              solteiro, armário, sacada aberta para a brisa da Lagoinha, banheiro privativo e uma
              cozinha equipada com fogão, forno, geladeira, cafeteira e utensílios básicos.
            </p>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              É o formato ideal para quem viaja em família ou a dois e prefere manter o próprio
              ritmo — seja preparando um lanche rápido após a praia, aproveitando o espaço de café
              da manhã na cobertura ou relaxando na piscina com hidromassagem cercada pelo jardim.
            </p>
          </section>

          {/* Comodidades estruturadas estilo Booking.com */}
          <section
            aria-label="Comodidades completas do flat"
            className="space-y-6 border-t border-[var(--border-light)] pt-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                O que você encontra no flat
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                Comodidades da unidade e da propriedade
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {AMENITY_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-[20px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-5"
                >
                  <h3 className="font-display text-lg font-medium text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Informações transparentes para planejar a estadia */}
          <section className="rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
              Antes de reservar sua estadia
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Para garantir total transparência, os valores das diárias variam conforme o período,
              feriados e número de hóspedes. Ao consultar pelo painel ao lado, nossa equipe confirma
              na hora a disponibilidade, os horários de check-in e check-out, as condições do café
              da manhã na cobertura e o que levar para sua hospedagem.
            </p>
          </section>
        </div>

        {/* Coluna lateral fixa: Painel de agendamento */}
        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <InlineBookingPanel
            contextLabel="Flat de 20 m² no Solar do Forte"
            sourceSection="acomodacoes_booking_panel"
          />
        </div>
      </div>
    </SubpageShell>
  );
}
