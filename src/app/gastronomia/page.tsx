import type { Metadata } from "next";
import { RESORT_FACTS } from "../../config/facts.config";
import { MEDIA_SLOTS, ROOM_GALLERIES } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { RoomGallery } from "../../components/acomodacoes/RoomGallery";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "Gastronomia: Restaurante Taioba, Deck Maria Mulata e Bar Maria Farinha",
  description:
    "Restaurante Taioba à la carte até 23h com frutos do mar e cozinha brasileira, Deck Maria Mulata frente ao mar e Bar Maria Farinha na piscina do Itamambuca Eco Resort.",
  alternates: { canonical: "/gastronomia" },
};

const SPACES = [
  {
    name: "Restaurante Taioba",
    badge: `Almoço e jantar à la carte até ${RESORT_FACTS.horarioTaioba}`,
    desc: "Salão principal em arquitetura de madeira junto aos jardins e piscinas. Serve peixes, frutos do mar, carnes, massas, saladas e sobremesas diariamente, com música ao vivo em pacotes selecionados.",
  },
  {
    name: "Deck Maria Mulata",
    badge: "De frente para o mar",
    desc: "Deck de madeira voltado para a Praia de Itamambuca, com serviço de drinks, bebidas, lanches e porções estendido diretamente à faixa de areia.",
  },
  {
    name: "Bar Maria Farinha",
    badge: "Bar molhado na piscina",
    desc: "Integrado a uma das piscinas, ao lado do Restaurante Taioba, atendendo com bebidas e petiscos ao ar livre.",
  },
];

export default function GastronomiaPage() {
  const media = MEDIA_SLOTS["gastronomia-taioba"];
  const photos = ROOM_GALLERIES["gastronomia-taioba"];
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Restaurante Taioba — Itamambuca Eco Resort",
    servesCuisine: ["Brasileira", "Frutos do Mar", "Internacional"],
    telephone: RESORT_FACTS.telefoneE164,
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
    <SubpageShell
      eyebrow="Mesa, Piscina e Praia"
      title="Restaurante Taioba, Deck Maria Mulata e Bar Maria Farinha"
      lead="Três ambientes gastronômicos distribuídos entre os jardins de madeira, a piscina e a areia de Itamambuca."
      currentPath="/gastronomia"
      breadcrumbName="Gastronomia"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="h-[420px] overflow-hidden rounded-[24px] bg-[var(--bg-dark)] lg:col-span-5">
          <MediaSlot
            src={media.src}
            srcSet={media.srcSet}
            sizes="(max-width: 1023px) 100vw, 42vw"
            alt={media.alt}
            placeholderLabel={media.placeholderLabel}
            tone={media.tone}
            focalPoint={media.focalPoint}
            priority
          />
        </div>
        <div className="space-y-5 lg:col-span-7">
          {SPACES.map((sp) => (
            <article
              key={sp.name}
              className="rounded-[20px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6"
            >
              <span className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                {sp.badge}
              </span>
              <h2 className="mt-1 font-display text-2xl font-medium text-[var(--text-primary)]">
                {sp.name}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                {sp.desc}
              </p>
            </article>
          ))}
        </div>
      </div>

      {photos.length > 1 && (
        <div className="mt-14">
          <RoomGallery photos={photos} title="Galeria de gastronomia e bares" />
        </div>
      )}
    </SubpageShell>
  );
}
