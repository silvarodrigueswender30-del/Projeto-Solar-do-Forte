"use client";

import React, { useEffect, useState } from "react";
import { buildOmnibeesUrl, buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { RESORT_FACTS } from "../../config/facts.config";
import { ArrowUpRightIcon, CloseIcon, WhatsAppIcon } from "./Icons";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  sourceSection?: string;
}

export function BookingModal({ open, onClose, sourceSection = "modal" }: BookingModalProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const targetUrl = buildOmnibeesUrl({
    checkIn: checkIn || undefined,
    checkOut: checkOut || undefined,
    adults,
    children,
    sourceSection,
  });

  const waUrl = buildWhatsAppUrl(
    `Olá. Gostaria de consultar disponibilidade no Itamambuca Eco Resort${
      checkIn && checkOut ? ` de ${checkIn} a ${checkOut}` : ""
    } para ${adults} adulto(s)${children > 0 ? ` e ${children} criança(s)` : ""}.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-[900] flex items-end justify-center bg-[var(--ita-color-bg-overlay)] p-4 backdrop-blur-[15px] sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[30px] bg-[var(--bg-page)] p-6 text-[var(--text-primary)] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Central de Reservas · Omnibees
            </p>
            <h2 id="booking-modal-title" className="mt-1 font-display text-2xl font-medium tracking-tight">
              Consultar disponibilidade
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de consulta"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-light)] text-[var(--text-primary)] transition hover:bg-[var(--bg-surface)]"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {RESORT_FACTS.totalApartamentosHotel} apartamentos e bangalôs pé na areia na Praia de
          Itamambuca, em {RESORT_FACTS.areaReservaFormatada} de Mata Atlântica.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--text-primary)]">
            Check-in
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="min-h-11 rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--text-primary)]">
            Check-out
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="min-h-11 rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--text-primary)]">
            Adultos
            <select
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="min-h-11 rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              {[1, 2, 3, 4].map((n) => (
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
              className="min-h-11 rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              {[0, 1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "criança" : "crianças"}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("omnibees_booking_click", sourceSection, {
                checkIn,
                checkOut,
                adults,
                children,
              })
            }
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--ambar-solar)] px-6 py-3 text-sm font-semibold text-[var(--indigo-noturno)] shadow-[0_8px_24px_rgba(212,144,42,0.30)] transition hover:bg-[var(--dourado-areia)]"
          >
            <span>Reservar estadia</span>
            <ArrowUpRightIcon size={18} />
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent("whatsapp_click", `${sourceSection}_modal`)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:opacity-85"
          >
            <WhatsAppIcon size={18} className="text-[var(--accent)]" />
            <span>Falar com a reserva</span>
          </a>
        </div>
      </div>
    </div>
  );
}
