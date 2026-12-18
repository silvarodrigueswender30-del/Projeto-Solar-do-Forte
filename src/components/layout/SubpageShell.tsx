import React from "react";
import Link from "next/link";
import { buildOmnibeesUrl, buildWhatsAppUrl } from "../../config/booking.config";
import { RESORT_FACTS } from "../../config/facts.config";
import { ArrowUpRightIcon, WhatsAppIcon } from "../ui/Icons";
import { EditorialFooter } from "../sections/EditorialFooter";
import { InternalHeader } from "./InternalHeader";

interface SubpageShellProps {
  eyebrow: string;
  title: string;
  lead: string;
  currentPath: string;
  breadcrumbName: string;
  children: React.ReactNode;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://itamambuca.com.br";

export function SubpageShell({
  eyebrow,
  title,
  lead,
  currentPath,
  breadcrumbName,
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
        <InternalHeader currentPath={currentPath} ctaVariant="reservar" />

        <main id="conteudo-principal">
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
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildOmnibeesUrl({ sourceSection: currentPath })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--bg-dark)] px-6 py-3 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
                >
                  <span>Consultar disponibilidade</span>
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
            </div>
          </section>

          <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:py-20">{children}</div>
        </main>

        <EditorialFooter />
      </div>
    </>
  );
}
