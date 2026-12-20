"use client";

import React from "react";
import { RESORT_FACTS } from "../../config/facts.config";
import { MEDIA_SLOTS } from "../../config/media.config";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { ArrowUpRightIcon, WhatsAppIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";

const STATS = [
  {
    id: "rating",
    value: RESORT_FACTS.googleNota,
    label: `Nota média no Google Maps, com ${RESORT_FACTS.googleAvaliacoesFormatado} avaliações.`,
  },
  {
    id: "area",
    value: "20 m²",
    label: "Flats com cozinha equipada, ar-condicionado e sacada.",
  },
  {
    id: "capacity",
    value: "2 a 4 pessoas",
    label: "Capacidade por flat, com cama de casal e cama de solteiro.",
  },
];

export function StatsCounters() {
  const media = MEDIA_SLOTS["stats-arch"];

  return (
    <section
      aria-label="Dados do Solar do Forte"
      className="bg-[var(--bg-claro)] px-4 py-16 text-[var(--indigo-noturno)] sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--texto-sobre-claro-suave)]">
            Solar do Forte Flats · Ubatuba
          </p>

          <div className="mt-10 divide-y divide-[var(--linha-sutil)] border-t border-b border-[var(--linha-sutil)]">
            {STATS.map((st) => (
              <div
                key={st.id}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="sm:col-span-5">
                  <span
                    className="counter-num font-display text-[40px] leading-none font-medium tracking-[-0.03em] text-[var(--indigo-noturno)] tabular-nums sm:text-[48px]"
                  >
                    {st.value}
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
              srcSet={media.srcSet}
              sizes="(max-width: 1023px) 94vw, 50vw"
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
