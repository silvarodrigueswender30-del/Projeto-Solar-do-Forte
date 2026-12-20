import type { Metadata } from "next";
import Link from "next/link";
import { LEISURE_CARDS } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { ArrowUpRightIcon } from "../../components/ui/Icons";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "Piscina, jardim e lazer na Lagoinha",
  description: "Conheça a piscina com hidromassagem, o jardim, o espaço de café na cobertura e as áreas de convivência do Solar do Forte, em Ubatuba.",
  alternates: { canonical: "/lazer" },
};

export default function LazerPage() {
  return (
    <SubpageShell
      eyebrow="Solar do Forte · Ubatuba"
      title="Lazer entre a piscina e o jardim"
      lead="A área comum reúne piscina ao ar livre com hidromassagem, jardim, terraço na cobertura, churrasqueira, jogos e sala de TV."
      currentPath="/lazer"
      breadcrumbName="Lazer"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {LEISURE_CARDS.map((card) => (
          <article
            key={card.title}
            className="group flex flex-col overflow-hidden rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-page)] transition hover:border-[var(--accent)]"
          >
            <div className="h-72 overflow-hidden bg-[var(--bg-dark)]">
              <MediaSlot
                src={card.src}
                srcSet={card.srcSet}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                alt={card.alt}
                placeholderLabel={card.label}
                tone={card.tone}
                focalPoint={card.focalPoint}
                className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                {card.tag}
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[var(--text-primary)]">
                {card.title}
              </h2>
              {card.description && (
                <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                  {card.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Consulte datas, disponibilidade e condições da sua estadia diretamente com a equipe do Solar do Forte.
        </p>
        <Link
          href="/galeria"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--bg-dark)] px-6 py-3 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
        >
          <span>Ver galeria completa</span>
          <ArrowUpRightIcon size={16} />
        </Link>
      </div>
    </SubpageShell>
  );
}
