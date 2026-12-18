"use client";

import React, { useEffect, useRef } from "react";
import { RESORT_FACTS } from "../../config/facts.config";
import { MEDIA_SLOTS } from "../../config/media.config";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { ArrowUpRightIcon, WhatsAppIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";

const STATS = [
  {
    id: "area",
    target: 100000,
    suffix: " m²",
    fallback: "100.000 m²",
    label: "De reserva particular de Mata Atlântica no encontro do Rio Itamambuca com o mar.",
  },
  {
    id: "reviews",
    target: 3038,
    suffix: "",
    fallback: "3.038",
    label: `Avaliações verificadas no perfil público do Google Maps com nota ${RESORT_FACTS.googleNota}/5 (verificado em ${RESORT_FACTS.googleDataVerificacao}).`,
  },
  {
    id: "apartments",
    target: 76,
    suffix: "",
    fallback: "76",
    label: `Apartamentos e bangalôs no Hotel 4 estrelas, além de ${RESORT_FACTS.totalQuartosHostel} quartos de Hostel e Camping.`,
  },
];

export function StatsCounters() {
  const sectionRef = useRef<HTMLElement>(null);
  const media = MEDIA_SLOTS["stats-arch"];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((e) => e.isIntersecting)) return;
        started = true;
        obs.disconnect();

        const nodes = [...el.querySelectorAll<HTMLElement>(".counter-num")];
        const duration = 2100;
        const startTime = performance.now();

        const tick = (now: number) => {
          const p = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          for (const node of nodes) {
            const target = Number(node.dataset.target || "0");
            const suffix = node.dataset.suffix || "";
            const val = Math.round(target * (0.15 + 0.85 * eased));
            node.textContent = `${val.toLocaleString("pt-BR")}${suffix}`;
          }
          if (p < 1) rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Números reais do Itamambuca Eco Resort"
      className="bg-[var(--bg-claro)] px-4 py-16 text-[var(--indigo-noturno)] sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3" aria-hidden="true">
              {["H", "S", "G", "E"].map((ch, idx) => (
                <span
                  key={ch}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--marfim)] bg-[var(--verde-mar-profundo)] text-xs font-semibold text-[var(--dourado-areia)]"
                  style={{ zIndex: 4 - idx }}
                >
                  {ch}
                </span>
              ))}
            </div>
            <p className="text-sm leading-tight text-[var(--texto-sobre-claro-suave)]">
              <strong className="block font-medium text-[var(--indigo-noturno)]">
                Hospitalidade, SPA, Gastronomia & Eventos
              </strong>
              <span>{RESORT_FACTS.instagramSeguidores} seguidores no Instagram</span>
            </p>
          </div>

          <div className="mt-10 divide-y divide-[var(--linha-sutil)] border-t border-b border-[var(--linha-sutil)]">
            {STATS.map((st) => (
              <div
                key={st.id}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="sm:col-span-5">
                  <span
                    className="counter-num font-display text-[40px] leading-none font-medium tracking-[-0.03em] text-[var(--indigo-noturno)] tabular-nums sm:text-[48px]"
                    data-target={st.target}
                    data-suffix={st.suffix}
                  >
                    {st.fallback}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--texto-sobre-claro-suave)] sm:col-span-7">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-[440px] overflow-hidden rounded-t-[220px] rounded-b-[30px] bg-[var(--areia-clara)] sm:h-[540px] lg:h-[600px]">
            <MediaSlot
              src={media.src}
              alt={media.alt}
              placeholderLabel={media.placeholderLabel}
              tone={media.tone}
              focalPoint={media.focalPoint}
            />

            <div className="absolute top-6 right-6 z-10">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-source="counters"
                onClick={() => trackConversionEvent("whatsapp_click", "stats_counters")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--marfim)] px-4 py-2 text-sm font-medium text-[var(--indigo-noturno)] shadow-md transition hover:bg-[var(--areia-clara)]"
              >
                <WhatsAppIcon size={17} className="text-[var(--verde-palmeira)]" />
                <span>{RESORT_FACTS.telefoneExibicao}</span>
              </a>
            </div>

            <div className="absolute right-5 bottom-5 left-5 z-10 flex items-center justify-between gap-4 rounded-[20px] border border-[var(--linha-sutil)] bg-[var(--marfim)] p-4 shadow-sm sm:left-auto sm:min-w-[300px]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--verde-palmeira)]">
                  Atendimento Direto
                </p>
                <p className="mt-0.5 text-sm font-medium text-[var(--indigo-noturno)]">
                  Fale com a central de reservas
                </p>
              </div>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir conversa no WhatsApp"
                onClick={() => trackConversionEvent("whatsapp_click", "stats_card")}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ambar-solar)] text-[var(--indigo-noturno)] shadow-[0_8px_24px_rgba(212,144,42,0.30)] transition hover:bg-[var(--dourado-areia)]"
              >
                <ArrowUpRightIcon size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
