"use client";

import React, { useState } from "react";
import { RESORT_FACTS } from "../../config/facts.config";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { ArrowUpRightIcon, WhatsAppIcon } from "../ui/Icons";

export function WeddingQuoteForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [convidados, setConvidados] = useState("150");
  const [dataCasamento, setDataCasamento] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const buildSummaryMessage = () => {
    return [
      "Olá, equipe de Eventos do Itamambuca Eco Resort.",
      "Gostaria de solicitar orçamento para casamento na praia:",
      `- Nome: ${nome || "(a informar)"}`,
      `- E-mail: ${email || "(a informar)"}`,
      `- Telefone: ${telefone || "(a informar)"}`,
      `- Número estimado de convidados: ${convidados || "a definir"}`,
      `- Data pretendida: ${dataCasamento || "a definir"}`,
    ].join("\n");
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !telefone.trim()) {
      setFeedback("Preencha ao menos seu nome e telefone para iniciarmos o atendimento.");
      return;
    }
    setFeedback("Abrindo atendimento com seus dados preenchidos no WhatsApp oficial.");
    trackConversionEvent("whatsapp_click", "wedding_quote_form", {
      convidados,
    });
    window.open(buildWhatsAppUrl(buildSummaryMessage()), "_blank", "noopener,noreferrer");
  };

  const mailtoHref = `mailto:${RESORT_FACTS.emailEventos}?subject=${encodeURIComponent(
    `Orçamento de Casamento — ${nome || "Itamambuca Eco Resort"}`
  )}&body=${encodeURIComponent(buildSummaryMessage())}`;

  return (
    <section
      id="orcamento"
      aria-label="Solicitar orçamento de casamento"
      className="py-12 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Atendimento Direto · Eventos
          </p>
          <h2 className="mt-2 font-display text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            Orçamento de casamento em Itamambuca
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Informe seus dados, a estimativa de convidados (até{" "}
            {RESORT_FACTS.capacidadeCasamentosTaioba} no Espaço Taioba) e a data pretendida para
            conversar diretamente com o atendimento do resort sobre bloqueio dos{" "}
            {RESORT_FACTS.totalApartamentosHotel} apartamentos, cerimônia no deck e festa.
          </p>

          <dl className="mt-6 space-y-3 border-t border-[var(--border-light)] pt-5 text-sm">
            <div>
              <dt className="font-semibold text-[var(--text-primary)]">Telefone e WhatsApp</dt>
              <dd className="text-[var(--text-secondary)]">{RESORT_FACTS.telefoneExibicao}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--text-primary)]">E-mail de eventos</dt>
              <dd className="text-[var(--text-secondary)]">{RESORT_FACTS.emailEventos}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--text-primary)]">Endereço</dt>
              <dd className="text-[var(--text-secondary)]">{RESORT_FACTS.enderecoCompleto}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmitWhatsApp} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Nome completo *
            </span>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome"
              className="mt-1.5 min-h-11 w-full rounded-[12px] border border-[var(--ita-color-border-primary)] bg-[var(--ita-color-bg-surface-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              E-mail *
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              className="mt-1.5 min-h-11 w-full rounded-[12px] border border-[var(--ita-color-border-primary)] bg-[var(--ita-color-bg-surface-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Telefone / WhatsApp *
            </span>
            <input
              type="tel"
              required
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="(12) 99999-9999"
              className="mt-1.5 min-h-11 w-full rounded-[12px] border border-[var(--ita-color-border-primary)] bg-[var(--ita-color-bg-surface-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Número de convidados (até {RESORT_FACTS.capacidadeCasamentosTaioba})
            </span>
            <input
              type="number"
              min={10}
              max={RESORT_FACTS.capacidadeCasamentosTaioba}
              value={convidados}
              onChange={(e) => setConvidados(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-[12px] border border-[var(--ita-color-border-primary)] bg-[var(--ita-color-bg-surface-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Data pretendida do casamento
            </span>
            <input
              type="date"
              value={dataCasamento}
              onChange={(e) => setDataCasamento(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-[12px] border border-[var(--ita-color-border-primary)] bg-[var(--ita-color-bg-surface-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>

          {feedback && (
            <p className="text-sm font-medium text-[var(--accent)] sm:col-span-2" role="status">
              {feedback}
            </p>
          )}

          <div className="mt-2 flex flex-wrap gap-3 sm:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ita-color-bg-fill-primary)] px-6 py-3 text-sm font-medium text-[var(--ita-color-text-on-primary)] transition hover:bg-[var(--ita-color-bg-fill-primary-hover)]"
            >
              <WhatsAppIcon size={17} />
              <span>Solicitar orçamento no WhatsApp</span>
            </button>
            <a
              href={mailtoHref}
              onClick={() => trackConversionEvent("whatsapp_click", "wedding_quote_email")}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--ita-color-border-primary)] bg-[var(--bg-page)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--ita-color-bg-surface-secondary)]"
            >
              <span>Enviar por e-mail ({RESORT_FACTS.emailEventos})</span>
              <ArrowUpRightIcon size={15} />
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
