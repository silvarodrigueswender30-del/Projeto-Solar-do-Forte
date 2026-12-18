"use client";

import React, { useState } from "react";
import {
  BedSuiteIcon,
  CalendarIcon,
  CompassIcon,
  LeafIcon,
  RingsEventIcon,
  SparkleSpaIcon,
  SunHorizonIcon,
  UtensilsIcon,
  WavesIcon,
} from "../ui/Icons";
import { BookingModal } from "../ui/BookingModal";

const DIFFERENTIALS = [
  {
    title: "Pé na areia em Itamambuca",
    desc: "Passagem direta à Praia de Itamambuca, no Km 36 da Rio-Santos, dentro de 100.000 m² de reserva particular.",
    Icon: SunHorizonIcon,
  },
  {
    title: "Cozinha em três ambientes",
    desc: "Restaurante Taioba à la carte até 23h, Deck Maria Mulata na praia e Bar Maria Farinha na piscina.",
    Icon: UtensilsIcon,
  },
  {
    title: "SPA ArmaZen",
    desc: "Bangalôs de bambu e piaçava entre lagos de carpas com massagens, ofurô, banhos e escalda-pés.",
    Icon: SparkleSpaIcon,
  },
  {
    title: "Duas piscinas e esportes",
    desc: "Piscinas em temperatura ambiente e complexo esportivo com Beach Tennis, tênis, futebol, vôlei e basquete.",
    Icon: WavesIcon,
  },
  {
    title: "Centro Náutico no rio",
    desc: "Saídas de caiaque, stand up paddle e Rivercat no Rio Itamambuca, além de trilhas e observação de aves.",
    Icon: CompassIcon,
  },
  {
    title: "Programação infantil",
    desc: "Brinquedoteca e equipe de recreação a partir de 6 anos em fins de semana, férias e feriados.",
    Icon: LeafIcon,
  },
  {
    title: "Casamentos até 300 pessoas",
    desc: "Cerimônias na faixa de areia com recepção no Espaço Taioba, além das áreas Helicônia, Bromélia e Portinho.",
    Icon: RingsEventIcon,
  },
  {
    title: "Hotel, Hostel e Camping",
    desc: "76 apartamentos e bangalôs no Hotel 4 estrelas, além de 38 quartos de Hostel e área de Camping arborizada.",
    Icon: BedSuiteIcon,
  },
];

export function DifferentialsGrid() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section
      aria-label="Diferenciais do Itamambuca Eco Resort"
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
              O que acompanha sua estadia em Ubatuba
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 self-start rounded-full bg-[var(--ambar-solar)] px-6 py-3 text-sm font-semibold text-[var(--indigo-noturno)] shadow-[0_8px_24px_rgba(212,144,42,0.30)] transition hover:bg-[var(--dourado-areia)] sm:self-auto"
          >
            <CalendarIcon size={17} />
            <span>Reservar estadia</span>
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
