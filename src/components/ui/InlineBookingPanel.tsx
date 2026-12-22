"use client";

import React, { useMemo, useState } from "react";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { RESORT_FACTS } from "../../config/facts.config";
import { ArrowUpRightIcon, WhatsAppIcon } from "./Icons";

interface InlineBookingPanelProps {
  contextLabel?: string;
  sourceSection?: string;
}

function formatDatePtBr(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

export function InlineBookingPanel({
  contextLabel = "Flat de 20 m² no Solar do Forte",
  sourceSection = "subpage_booking_panel",
}: InlineBookingPanelProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [profile, setProfile] = useState("Casal ou família");

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const whatsappMessage = useMemo(() => {
    const parts = [`Olá! Gostaria de consultar disponibilidade e valores para ${contextLabel}.`];
    if (checkIn && checkOut) {
      parts.push(
        `Período: ${formatDatePtBr(checkIn)} a ${formatDatePtBr(checkOut)}${
          nights > 0 ? ` (${nights} ${nights === 1 ? "diária" : "diárias"})` : ""
        }.`
      );
    } else if (checkIn) {
      parts.push(`Entrada prevista: ${formatDatePtBr(checkIn)}.`);
    }
    parts.push(`Hóspedes: ${guests} ${guests === "1" ? "pessoa" : "pessoas"} (${profile}).`);
    return parts.join(" ");
  }, [checkIn, checkOut, guests, nights, profile, contextLabel]);

  const whatsappHref = buildWhatsAppUrl(whatsappMessage, "primary");
  const whatsappSecondaryHref = buildWhatsAppUrl(whatsappMessage, "secondary");

  return (
    <aside
      aria-label="Painel de agendamento e consulta direta"
      className="rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-7"
    >
      {/* Cabeçalho estilo Booking */}
      <div className="flex items-start justify-between gap-3 border-b border-[var(--border-light)] pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Reserva direta
          </p>
          <h2 className="mt-1 font-display text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
            Consultar disponibilidade
          </h2>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="inline-flex items-center rounded-lg bg-[var(--bg-dark)] px-2.5 py-1 text-sm font-semibold text-[var(--marfim)]">
            {RESORT_FACTS.googleNota} ★
          </span>
          <span className="mt-1 text-[11px] font-medium text-[var(--text-secondary)]">
            {RESORT_FACTS.googleAvaliacoesFormatado} avaliações
          </span>
        </div>
      </div>

      {/* Formulário de datas e hóspedes */}
      <div className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              Check-in
            </span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--bg-dark)] focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              Check-out
            </span>
            <input
              type="date"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--bg-dark)] focus:outline-none"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              Hóspedes (até 4)
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--bg-dark)] focus:outline-none"
            >
              <option value="1">1 pessoa</option>
              <option value="2">2 pessoas</option>
              <option value="3">3 pessoas</option>
              <option value="4">4 pessoas</option>
            </select>
          </label>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              Perfil da viagem
            </span>
            <select
              value={profile}
              onChange={(e) => setProfile(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--bg-dark)] focus:outline-none"
            >
              <option value="Casal ou família">Casal ou família</option>
              <option value="Viagem em família">Viagem em família</option>
              <option value="Fim de semana a dois">Fim de semana a dois</option>
              <option value="Férias na praia">Férias na praia</option>
            </select>
          </label>
        </div>

        {nights > 0 && (
          <div className="rounded-xl bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)]">
            <strong>
              {nights} {nights === 1 ? "diária" : "diárias"}
            </strong>{" "}
            · {guests} {guests === "1" ? "hóspede" : "hóspedes"} ·{" "}
            <span className="text-[var(--text-secondary)]">
              {formatDatePtBr(checkIn)} a {formatDatePtBr(checkOut)}
            </span>
          </div>
        )}

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("whatsapp_click", sourceSection, {
              guests,
              nights,
              context: contextLabel,
            })
          }
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--bg-dark)] px-6 py-3.5 text-sm font-semibold text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
        >
          <WhatsAppIcon size={18} className="text-[var(--ambar-solar)]" />
          <span>Consultar disponibilidade no WhatsApp</span>
          <ArrowUpRightIcon size={16} />
        </a>

        <p className="text-center text-xs text-[var(--text-secondary)]">
          Atendimento direto:{" "}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--text-primary)] underline-offset-2 hover:underline"
          >
            {RESORT_FACTS.telefoneExibicao}
          </a>{" "}
          ou{" "}
          <a
            href={whatsappSecondaryHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("whatsapp_click", `${sourceSection}_secondary`, {
                guests,
                nights,
                context: contextLabel,
              })
            }
            className="font-semibold text-[var(--text-primary)] underline-offset-2 hover:underline"
          >
            {RESORT_FACTS.telefoneSecundarioExibicao}
          </a>
        </p>
      </div>

      {/* Resumo de benefícios diretos */}
      <ul className="mt-5 space-y-2 border-t border-[var(--border-light)] pt-4 text-sm text-[var(--text-secondary)]">
        <li className="flex items-start gap-2">
          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
          <span>Consulta direta sem taxas de intermediários</span>
        </li>
        <li className="flex items-start gap-2">
          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
          <span>Flats de 20 m² com cozinha equipada e ar-condicionado</span>
        </li>
        <li className="flex items-start gap-2">
          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
          <span>Piscina com hidromassagem, jardim e área de lazer</span>
        </li>
      </ul>
    </aside>
  );
}
