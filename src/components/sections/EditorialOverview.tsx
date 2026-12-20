"use client";

import React, { useRef } from "react";
import { MEDIA_SLOTS } from "../../config/media.config";
import { useDesktopGsap } from "../../lib/useDesktopGsap";
import { MapPinIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";
import { RichTitle } from "../ui/RichTitle";

const H2_LINES = ["Um endereço de sol, jardim e *descanso*."] as const;

/**
 * Seção 3 — Apresentação Editorial da Pousada Solar do Forte
 * Estrutura baseada na Seção 2 do mockup, utilizando exclusivamente fatos
 * verificados em 01-estrategia/tabela-afirmacoes-factuais.md (F02, F03, F04, F05, F08, F09, C01, C02).
 */
export function EditorialOverview() {
  const rootRef = useRef<HTMLElement>(null);
  const photoCardRef = useRef<HTMLDivElement>(null);
  const slot = MEDIA_SLOTS["sec3-editorial"];
  const nightSlot = MEDIA_SLOTS["sec3-editorial-noite"];

  useDesktopGsap(1024, (gsap) => {
    const root = rootRef.current;
    const card = photoCardRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const h2Lines = root.querySelectorAll<HTMLElement>(".editorial-h2-line");
      if (h2Lines.length) {
        gsap.fromTo(
          h2Lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      const copyBlocks = root.querySelectorAll<HTMLElement>(".editorial-copy-fade");
      if (copyBlocks.length) {
        gsap.fromTo(
          copyBlocks,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: root,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      if (card) {
        gsap.fromTo(
          card,
          { scale: 0.96, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );

        const badge = card.querySelector<HTMLElement>(".editorial-photo-badge");
        if (badge) {
          gsap.fromTo(
            badge,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              delay: 0.2,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: card,
                start: "top 84%",
                once: true,
              },
            }
          );
        }

        const photoInner = card.querySelector<HTMLElement>(".editorial-photo-parallax");
        if (photoInner) {
          gsap.fromTo(
            photoInner,
            { y: -12 },
            {
              y: 12,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }
      }
    }, root);

    return () => ctx.revert();
  });

  return (
    <section
      ref={rootRef}
      id="essencia"
      aria-labelledby="sobre-heading"
      className="relative bg-[var(--bg-page)] px-6 py-16 text-[var(--text-primary)] md:px-10 md:py-20 lg:px-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-y-10 lg:min-h-[max(640px,calc(100svh-160px))] lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-x-8 lg:gap-y-0">
        {/* 1. Canto superior esquerdo: rótulo em 2 partes com divisória vertical fina (F02, F05) */}
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
          <p className="inline-flex items-center text-[13px] leading-snug font-medium tracking-[0.01em] text-[var(--solar-color-text-tertiary)]">
            <span>Solar do Forte</span>
            <span
              aria-hidden="true"
              className="mx-3 inline-block h-3.5 w-px bg-current opacity-35"
            />
            <span>Ubatuba · Sul do litoral</span>
          </p>
        </div>

        {/* 2. Coluna direita (colunas 7 a 12, ~48%-50% em diante, igual ao mockup): H2 + 2 parágrafos + botão pill ghost */}
        <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <h2
            id="sobre-heading"
            className="font-display text-[clamp(30px,3.4vw,48px)] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--text-primary)]"
          >
            <span className="editorial-h2-line block"><RichTitle text={H2_LINES[0]} /></span>
          </h2>

          <div className="mt-7 max-w-[56ch] space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
            <p className="editorial-copy-fade">
              O dia começa com café da manhã self-service na cobertura e segue entre a piscina, o jardim e a Praia da Lagoinha, a poucos minutos a pé.
            </p>
            <p className="editorial-copy-fade">
              Cada flat de 20 m² acomoda de 2 a 4 pessoas, com cama de casal e solteiro, ar-condicionado, sacada e cozinha completa: fogão, forno, geladeira e cafeteira.
            </p>
          </div>

          <div className="editorial-copy-fade mt-8 max-w-[56ch]">
            <a
              href="#acomodacoes"
              className="group flex min-h-[52px] w-full items-center justify-between rounded-full border border-[var(--borda-secundario-claro)] px-6 py-3 text-sm font-medium text-[var(--indigo-noturno)] transition hover:border-[var(--indigo-noturno)] hover:bg-[var(--areia-clara)]"
            >
              <span>Conhecer os flats</span>
              <span
                aria-hidden="true"
                className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* 3. Coluna esquerda inferior (colunas 1 a 3/4, largura ~27% com grande respiro até o texto): cartão 4:5 */}
        <div className="lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-2 lg:self-end lg:pt-12 lg:max-w-[355px]">
          <div
            ref={photoCardRef}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[var(--bg-surface)] shadow-sm"
          >
            <div className="editorial-photo-parallax relative h-[106%] w-full -translate-y-[3%]">
              <div className="absolute inset-0">
                <MediaSlot
                  src={slot.src}
                  srcSet={slot.srcSet}
                  sizes="(max-width: 1023px) 92vw, 360px"
                  alt={slot.alt}
                  placeholderLabel={slot.placeholderLabel}
                  tone={slot.tone}
                  focalPoint={slot.focalPoint}
                />
              </div>
              <div className="editorial-night-layer pointer-events-none absolute inset-0" aria-hidden="true">
                <MediaSlot
                  src={nightSlot.src}
                  srcSet={nightSlot.srcSet}
                  sizes="(max-width: 1023px) 92vw, 360px"
                  alt=""
                  placeholderLabel={nightSlot.placeholderLabel}
                  tone={nightSlot.tone}
                  focalPoint={nightSlot.focalPoint}
                />
              </div>
            </div>

            {/* Selo de vidro translúcido na parte inferior da foto */}
            <div
              className="editorial-photo-badge absolute inset-x-3.5 bottom-3.5 z-10 flex items-center gap-3 rounded-[14px] border border-[rgba(215,180,115,0.32)] bg-[rgba(24,63,62,0.88)] px-3.5 py-3 text-[var(--marfim)] shadow-[0_10px_28px_rgba(16,44,43,0.36)] backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(215,180,115,0.35)] bg-[rgba(16,44,43,0.65)] text-[var(--dourado-areia)]"
              >
                <MapPinIcon size={16} />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--dourado-areia)]">
                  Flats 20 m² · Ubatuba
                </span>
                <span className="mt-0.5 flex items-center gap-2 text-sm font-medium text-[var(--marfim)]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--ambar-solar)]"
                  />
                  <span className="truncate">Piscina com hidro e cozinha</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Base da coluna direita (colunas 7 a 12): credibilidade + endereço */}
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-3 lg:self-end lg:pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-[var(--border-light)] pt-5 text-[13px] leading-snug text-[var(--solar-color-text-tertiary)]">
            <p className="max-w-[56ch]">
            Nota 4,7 no Google · Condomínio Samola, Rua dos Cravos, 139
            </p>
            <span className="tabular-nums font-medium">2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
