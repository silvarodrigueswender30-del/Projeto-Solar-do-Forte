"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { MEDIA_SLOTS } from "../../config/media.config";
import { RESORT_FACTS } from "../../config/facts.config";
import { useDesktopGsap } from "../../lib/useDesktopGsap";
import { ArrowDownIcon, ArrowUpRightIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";
import { RichTitle } from "../ui/RichTitle";

const PILLARS = [
  {
    id: "01",
    title: "Cozinha completa",
    mediaId: "pill-familias",
    href: "/acomodacoes",
    details:
      "Prepare cafés e refeições no próprio flat com fogão, forno, geladeira, cafeteira e utensílios.",
  },
  {
    id: "02",
    title: "Piscina com hidro",
    mediaId: "pill-casais",
    href: "/lazer",
    details:
      "Após a praia, aproveite a piscina ao ar livre com hidromassagem cercada por área verde e terraço.",
  },
  {
    id: "03",
    title: "Jardim e terraço",
    mediaId: "pill-casamentos",
    href: "/lazer",
    details:
      "Salão com mesa de bilhar e pingue-pongue, sala de TV, churrasqueira e lounge compartilhado.",
  },
  {
    id: "04",
    title: "Café na cobertura",
    mediaId: "pill-eco",
    href: "/lazer",
    details:
      "Terraço coberto no andar superior com vista aberta para o verde da Praia da Lagoinha.",
  },
];

const SECONDARY_MARQUEE = [
  "PRAIA DA LAGOINHA",
  "UBATUBA · LITORAL NORTE",
  "FLATS COM COZINHA",
  "PISCINA COM HIDRO",
  "ATENDIMENTO DIRETO",
];

export function ExperiencesPills() {
  const [openId, setOpenId] = useState<string | null>("01");
  const containerRef = useRef<HTMLElement>(null);

  useDesktopGsap(1024, (gsap) => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(".solution-pill-item", {
        x: 36,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".solutions-pill-stack", start: "top 90%", once: true },
      });
    }, el);
    return () => ctx.revert();
  });

  return (
    <section
      ref={containerRef}
      data-surface="dark"
      aria-label="Ritmos da estadia no Solar do Forte"
      className="relative overflow-hidden rounded-t-[24px] bg-[var(--bg-dark)] pt-16 pb-12 text-[var(--text-inverse)] lg:rounded-t-[30px] lg:pt-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
            Ritmos da estadia
          </p>
          <h2 className="mt-2 font-display text-[34px] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[44px] lg:text-[48px]">
            <RichTitle text="Entre a piscina, o jardim e o *mar*." />
          </h2>
          <Link
            href="/lazer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--accent-on-dark)] transition hover:text-[var(--text-inverse)]"
          >
            <span>Explorar todas as atividades</span>
            <ArrowUpRightIcon size={16} />
          </Link>
        </div>

        <div className="solutions-pill-stack space-y-3 lg:col-span-7">
          {PILLARS.map((pill) => {
            const isOpen = openId === pill.id;
            const media = MEDIA_SLOTS[pill.mediaId];
            return (
              <div
                key={pill.id}
                className="solution-pill-item overflow-hidden rounded-[32px] bg-[var(--bg-page)] text-[var(--text-primary)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : pill.id)}
                  className="flex min-h-[76px] w-full items-center justify-between gap-4 p-2.5 pr-4 text-left transition hover:bg-[var(--bg-surface)]"
                >
                  <div className="flex items-center gap-4">
                    <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[var(--border-light)]">
                      <MediaSlot
                        src={media.src}
                        srcSet={media.srcSet}
                        sizes="56px"
                        alt={media.alt}
                        placeholderLabel={media.placeholderLabel}
                        tone={media.tone}
                        focalPoint={media.focalPoint}
                        hideLabel
                      />
                    </span>
                    <div>
                      <span className="text-sm font-semibold text-[var(--accent)]">{pill.id}</span>
                      <h3 className="font-display text-lg font-medium sm:text-[22px]">
                        {pill.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[var(--bg-dark)] text-[var(--text-inverse)]"
                        : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
                    }`}
                  >
                    <ArrowDownIcon size={18} />
                  </span>
                </button>

                <div className="faq-panel" data-open={isOpen ? "true" : "false"}>
                  <div className="faq-panel-inner">
                    <div className="border-t border-[var(--border-light)] px-6 pt-3 pb-5 text-base leading-relaxed text-[var(--text-secondary)]">
                      <p>{pill.details}</p>
                      <Link
                        href={pill.href}
                        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[var(--indigo-noturno)] underline decoration-[var(--dourado-areia)] underline-offset-4 hover:opacity-80"
                      >
                        <span>Ver detalhes completos</span>
                        <ArrowUpRightIcon size={15} className="text-[var(--dourado-areia)]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Marquee outline discreto sem salto */}
      <div className="mt-16 overflow-hidden border-t border-[var(--border-dark)] pt-8">
        <div
          className="marquee-track items-center"
          style={{ ["--marquee-duration" as string]: "30s" }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {SECONDARY_MARQUEE.map((txt, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="mx-2.5 rounded-full border border-[var(--border-dark)] px-5 py-2 text-sm font-medium tracking-[0.12em] whitespace-nowrap text-[var(--text-inverse-muted)]"
                >
                  {txt}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">{RESORT_FACTS.nome}</span>
    </section>
  );
}
