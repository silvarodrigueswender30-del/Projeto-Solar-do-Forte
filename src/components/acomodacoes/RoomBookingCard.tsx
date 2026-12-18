"use client";

import React, { useState } from "react";
import { buildOmnibeesUrl, buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { ArrowUpRightIcon, CheckIcon, WhatsAppIcon } from "../ui/Icons";

interface RoomBookingCardProps {
  roomTitle: string;
  roomSlug: string;
  metragem: string;
  capacidade: string;
  maxGuests: number;
  observacoes: readonly string[];
}

export function RoomBookingCard({
  roomTitle,
  roomSlug,
  metragem,
  capacidade,
  maxGuests,
  observacoes,
}: RoomBookingCardProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(Math.min(2, maxGuests));
  const [children, setChildren] = useState(0);

  const safeAdults = Math.min(adults, maxGuests);
  const omnibeesUrl = buildOmnibeesUrl({
    checkIn: checkIn || undefined,
    checkOut: checkOut || undefined,
    adults: safeAdults,
    children,
    roomSlug,
    sourceSection: `room_${roomSlug}`,
  });

  const waUrl = buildWhatsAppUrl(
    `Olá. Gostaria de consultar tarifas e disponibilidade para ${roomTitle} (${metragem}) no Itamambuca Eco Resort${
      checkIn && checkOut ? ` de ${checkIn} a ${checkOut}` : ""
    } para ${safeAdults} adulto(s)${children > 0 ? ` e ${children} criança(s)` : ""}.`
  );

  return (
    <aside
      id="agendar"
      aria-label={`Consultar disponibilidade e reservar ${roomTitle}`}
      className="rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 text-[var(--text-primary)] shadow-sm lg:sticky lg:top-8 lg:p-7"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
        Central Oficial · Omnibees
      </p>
      <h2 className="mt-1 font-display text-2xl font-medium tracking-tight">
        Agendar {roomTitle}
      </h2>
      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
        {metragem} · {capacidade} · Tarifas dinâmicas consultadas em tempo real
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--text-primary)]">
          Check-in
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="min-h-11 rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)]"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--text-primary)]">
          Check-out
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="min-h-11 rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)]"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--text-primary)]">
          Adultos
          <select
            value={safeAdults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className="min-h-11 rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)]"
          >
            {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "adulto" : "adultos"}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--text-primary)]">
          Crianças
          <select
            value={children}
            onChange={(e) => setChildren(Number(e.target.value))}
            className="min-h-11 rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)]"
          >
            {[0, 1, 2, 3].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "criança" : "crianças"}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ul className="mt-5 space-y-2 border-t border-[var(--border-light)] pt-4">
        {observacoes.map((obs) => (
          <li key={obs} className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text-secondary)]">
            <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
            <span>{obs}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-3">
        <a
          href={omnibeesUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("omnibees_booking_click", `room_${roomSlug}`, {
              roomTitle,
              checkIn,
              checkOut,
              adults: safeAdults,
              children,
            })
          }
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--bg-dark)] px-6 py-3 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
        >
          <span>Consultar tarifa e reservar</span>
          <ArrowUpRightIcon size={18} />
        </a>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("whatsapp_click", `room_${roomSlug}_whatsapp`, { roomTitle })
          }
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-page)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-dark)] hover:text-[var(--text-inverse)]"
        >
          <WhatsAppIcon size={18} className="text-[var(--accent)]" />
          <span>Consultar este quarto no WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}
