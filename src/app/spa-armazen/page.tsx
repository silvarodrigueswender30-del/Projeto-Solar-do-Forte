import type { Metadata } from "next";
import { RESORT_FACTS } from "../../config/facts.config";
import { MEDIA_SLOTS, ROOM_GALLERIES } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { RoomGallery } from "../../components/acomodacoes/RoomGallery";
import { ArrowUpRightIcon } from "../../components/ui/Icons";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "SPA ArmaZen — Massagens, Ofurô e Bem-Estar em Ubatuba",
  description:
    "SPA ArmaZen no Itamambuca Eco Resort: bangalôs de bambu e piaçava entre lagos de carpas com massagens, ofurô, escalda-pés, banhos e esfoliações.",
  alternates: { canonical: "/spa-armazen" },
};

const THERAPIES = [
  "Massagens relaxantes e terapêuticas",
  "Hidroterapia em ofurô",
  "Escalda-pés",
  "Harmonização energética",
  "Drenagens e envoltórios",
  "Banhos e esfoliações corporais",
];

export default function SpaPage() {
  const media = MEDIA_SLOTS["spa-armazen"];
  const photos = ROOM_GALLERIES["spa-armazen"];
  return (
    <SubpageShell
      eyebrow="Silêncio e Cuidado Corporal"
      title="SPA ArmaZen entre lagos de carpas"
      lead="Bangalôs construídos em bambu e piaçava, cercados por lagos de carpas e vegetação tropical dentro da reserva do resort."
      currentPath="/spa-armazen"
      breadcrumbName="SPA ArmaZen"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="h-[460px] overflow-hidden rounded-[24px] bg-[var(--bg-dark)] lg:col-span-6">
          <MediaSlot
            src={media.src}
            srcSet={media.srcSet}
            sizes="(max-width: 1023px) 100vw, 50vw"
            alt={media.alt}
            placeholderLabel={media.placeholderLabel}
            tone={media.tone}
            focalPoint={media.focalPoint}
            priority
          />
        </div>
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl font-medium text-[var(--text-primary)]">
            Tratamentos disponíveis
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {THERAPIES.map((t) => (
              <li
                key={t}
                className="rounded-[14px] border border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-3 text-base font-medium text-[var(--text-primary)]"
              >
                {t}
              </li>
            ))}
          </ul>
          <a
            href={RESORT_FACTS.spaMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--bg-dark)] px-6 py-3 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
          >
            <span>Consultar menu de tratamentos</span>
            <ArrowUpRightIcon size={16} />
          </a>
        </div>
      </div>

      {photos.length > 1 && (
        <div className="mt-14">
          <RoomGallery photos={photos} title="Galeria do SPA ArmaZen" />
        </div>
      )}
    </SubpageShell>
  );
}
