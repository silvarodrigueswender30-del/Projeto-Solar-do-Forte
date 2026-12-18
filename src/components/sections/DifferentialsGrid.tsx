"use client";

import React, { useState } from "react";
import { CalendarIcon, SunHorizonIcon, UtensilsIcon, WavesIcon } from "../ui/Icons";
import { BookingModal } from "../ui/BookingModal";
import { RichTitle } from "../ui/RichTitle";

const DIFFERENTIALS = [
  {
    title: "Cozinha em todos os flats",
    desc: "Fogão, forno, geladeira, cafeteira e utensílios para viajar sem depender de horários.",
    Icon: UtensilsIcon,
  },
  {
    title: "Piscina com hidromassagem",
    desc: "Área externa cercada de verde para relaxar no retorno da Praia da Lagoinha.",
    Icon: WavesIcon,
  },
  {
    title: "Atendimento direto",
    desc: "Tire dúvidas sobre datas, unidades e disponibilidade direto pelo WhatsApp.",
    Icon: CalendarIcon,
  },
  {
    title: "Sul de Ubatuba",
    desc: "Na Rua dos Cravos, 139, dentro do acesso Condomínio Samola na Lagoinha.",
    Icon: SunHorizonIcon,
  },
];

export function DifferentialsGrid() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section
      aria-label="Diferenciais do Solar do Forte"
      className="bg-[var(--bg-page)] px-4 py-16 text-[var(--text-primary)] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              Estrutura e atendimento
            </p>
            <h2 className="mt-2 font-display text-[34px] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[44px] lg:text-[52px]">
              <RichTitle text="O que acompanha sua estadia em *Ubatuba*" />
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 self-start rounded-full bg-[var(--ambar-solar)] px-6 py-3 text-sm font-semibold text-[var(--indigo-noturno)] shadow-[0_8px_24px_rgba(212,144,42,0.30)] transition hover:bg-[var(--dourado-areia)] sm:self-auto"
          >
            <CalendarIcon size={17} />
            <span>Consultar valores</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map(({ title, desc, Icon }) => (
            <div key={title} className="flex flex-col items-start">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--accent)]">
                <Icon size={21} />
              </span>
              <h3 className="mt-4 font-display text-[22px] leading-snug font-semibold tracking-tight text-[var(--text-primary)]">
                {title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        sourceSection="differentials"
      />
    </section>
  );
}
