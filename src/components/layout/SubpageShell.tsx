import React from "react";
import Link from "next/link";
import { buildWhatsAppUrl } from "../../config/booking.config";
import { RESORT_FACTS } from "../../config/facts.config";
import { ArrowUpRightIcon, WhatsAppIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";
import { EditorialFooter } from "../sections/EditorialFooter";
import { InternalHeader } from "./InternalHeader";

export interface SubpageHeroMedia {
  src: string;
  srcSet?: string;
  alt: string;
  focalPoint?: string;
  tone?: "1" | "2" | "3";
}

interface SubpageShellProps {
  eyebrow: string;
  title: string;
  lead: string;
  currentPath: string;
  breadcrumbName: string;
  heroMedia?: SubpageHeroMedia;
  heroBadges?: readonly string[];
  hideHeaderCtas?: boolean;
  children: React.ReactNode;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.solardoforte.com.br";

export function SubpageShell({
  eyebrow,
  title,
  lead,
  currentPath,
  breadcrumbName,
  heroMedia,
  heroBadges,
  hideHeaderCtas = false,
  children,
}: SubpageShellProps) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: breadcrumbName, item: `${SITE_URL}${currentPath}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        <InternalHeader currentPath={currentPath} />

        <main id="conteudo-principal">
          {heroMedia ? (
            <section
              data-surface="dark"
              className="relative isolate flex min-h-[380px] items-end overflow-hidden bg-[var(--bg-dark)] px-4 py-14 text-[var(--marfim)] sm:min-h-[440px] sm:px-6 lg:min-h-[480px] lg:py-20"
            >
              <div className="absolute inset-0 -z-20">
                <MediaSlot
                  src={heroMedia.src}
                  srcSet={heroMedia.srcSet}
                  sizes="100vw"
                  alt={heroMedia.alt}
                  placeholderLabel={breadcrumbName}
                  tone={heroMedia.tone || "1"}
                  focalPoint={heroMedia.focalPoint || "50% 50%"}
                  priority
                />
              </div>

              {/* Scrim quente localizado atrás do bloco de texto (paleta --hero-scrim: 20 14 10) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                  background:
                    "radial-gradient(62% 72% at 24% 66%, rgb(20 14 10 / 0.72) 0%, rgb(20 14 10 / 0.44) 55%, rgb(20 14 10 / 0.14) 100%), linear-gradient(to top, rgb(20 14 10 / 0.72) 0%, rgb(20 14 10 / 0.18) 58%, rgb(20 14 10 / 0.12) 100%)",
                }}
              />

              <div className="mx-auto w-full max-w-[1400px]">
                <nav
                  aria-label="Breadcrumb"
                  className="text-sm font-medium text-white/80"
                >
                  <Link href="/" className="hover:text-white hover:underline">
                    Início
                  </Link>
                  <span className="mx-2">/</span>
                  <span className="text-[var(--marfim)]">{breadcrumbName}</span>
                </nav>

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--dourado-areia)] sm:text-sm">
                  {eyebrow}
                </p>

                <h1 className="mt-2 max-w-3xl font-display text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-[var(--marfim)] sm:text-5xl lg:text-[56px]">
                  {title}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                  {lead}
                </p>

                {heroBadges && heroBadges.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Destaques principais">
                    {heroBadges.map((badge) => (
                      <li
                        key={badge}
                        className="inline-flex items-center rounded-full border border-white/20 bg-[rgba(20,14,10,0.46)] px-4 py-1.5 text-xs font-medium text-[var(--marfim)] backdrop-blur-md sm:text-sm"
                      >
                        {badge}
                      </li>
                    ))}
                  </ul>
                )}

                {!hideHeaderCtas && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ambar-solar)] px-6 py-3 text-sm font-semibold text-[var(--indigo-noturno)] transition hover:bg-[var(--dourado-areia)]"
                    >
                      <WhatsAppIcon size={17} />
                      <span>Consultar disponibilidade</span>
                      <ArrowUpRightIcon size={16} />
                    </a>
                  </div>
                )}
              </div>
            </section>
          ) : (
            <section className="bg-[var(--bg-surface)] px-4 py-14 sm:px-6 lg:py-20">
              <div className="mx-auto max-w-[1400px]">
                <nav aria-label="Breadcrumb" className="text-sm font-medium text-[var(--text-secondary)]">
                  <Link href="/" className="hover:underline">Início</Link>
                  <span className="mx-2">/</span>
                  <span className="text-[var(--text-primary)]">{breadcrumbName}</span>
                </nav>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                  {eyebrow}
                </p>
                <h1 className="mt-2 max-w-3xl font-display text-4xl leading-[1.1] font-medium tracking-[-0.03em] sm:text-5xl">
                  {title}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{lead}</p>
                {!hideHeaderCtas && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--bg-dark)] px-6 py-3 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
                    >
                      <span>Consultar valores</span>
                      <ArrowUpRightIcon size={16} />
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-page)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:opacity-85"
                    >
                      <WhatsAppIcon size={17} className="text-[var(--accent)]" />
                      <span>WhatsApp {RESORT_FACTS.telefoneExibicao}</span>
                    </a>
                  </div>
                )}
              </div>
            </section>
          )}

          <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:py-16">{children}</div>
        </main>

        <EditorialFooter />
      </div>
    </>
  );
}
