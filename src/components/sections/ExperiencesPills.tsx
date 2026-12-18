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
    title: "Famílias e lazer ao ar livre",
    mediaId: "pill-familias",
    href: "/lazer-e-eco",
    details:
      "Duas piscinas em temperatura ambiente, Complexo Esportivo (Beach Tennis, tênis, futebol, vôlei e basquete), brinquedoteca e recreação infantil a partir de 6 anos em fins de semana, férias e feriados.",
  },
  {
    id: "02",
    title: "Casais e SPA ArmaZen",
    mediaId: "pill-casais",
    href: "/spa-armazen",
    details:
      "Bangalôs de 45 m², Suítes Master dedicadas a casais (36 m²) e atendimentos no SPA ArmaZen em bangalôs de bambu e piaçava cercados por lagos de carpas.",
  },
  {
    id: "03",
    title: "Casamentos e eventos na praia",
    mediaId: "pill-casamentos",
    href: "/casamentos-e-eventos",
    details:
      "Cerimônias na faixa de areia e recepção no Espaço Taioba para até 300 convidados, com gerador, acústica dedicada e hospedagem nos 76 apartamentos, além dos espaços Helicônia, Bromélia e Portinho.",
  },
  {
    id: "04",
    title: "Eco Lazer e Centro Náutico",
    mediaId: "pill-eco",
    href: "/lazer-e-eco#eco-lazer",
    details:
      "Saídas e aluguel de caiaque, stand up paddle e Rivercat no Rio Itamambuca, trilhas monitoradas, passeios de bicicleta e observação de aves.",
  },
];

const SECONDARY_MARQUEE = [
  "PRAIA DE ITAMAMBUCA",
  "UBATUBA · LITORAL NORTE",
  "HOTEL 4 ESTRELAS",
  "100.000 M² DE MATA ATLÂNTICA",
  "CENTRAL DE RESERVAS",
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
      aria-label="Formas de viver o Itamambuca Eco Resort"
      className="relative overflow-hidden rounded-t-[24px] bg-[var(--bg-dark)] pt-16 pb-12 text-[var(--text-inverse)] lg:rounded-t-[30px] lg:pt-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
            Ritmos da estadia
          </p>
          <h2 className="mt-2 font-display text-[34px] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[44px] lg:text-[48px]">
            <RichTitle text="Dias leves entre a piscina e a *praia*." />
          </h2>
          <Link
            href="/lazer-e-eco"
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
                        alt={media.alt}
                        placeholderLabel={media.placeholderLabel}
                        tone={media.tone}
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
