"use client";

import React, { useState } from "react";
import { FAQ_ITEMS, RESORT_FACTS } from "../../config/facts.config";

const CREDENTIALS = [
  {
    title: `Google Maps ${RESORT_FACTS.googleNota}/5`,
    sub: `${RESORT_FACTS.googleAvaliacoesFormatado} avaliações (${RESORT_FACTS.googleDataVerificacao})`,
  },
  {
    title: RESORT_FACTS.categoriaGoogle,
    sub: "Praia de Itamambuca · Ubatuba",
  },
  {
    title: RESORT_FACTS.instagramSeguidores,
    sub: `Seguidores em ${RESORT_FACTS.instagramHandle}`,
  },
  {
    title: "Central de Reservas",
    sub: "Motor oficial Omnibees e WhatsApp",
  },
];

export function ReputationAndFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-label="Reputação verificada e perguntas frequentes"
      className="bg-[var(--bg-surface)] px-4 pt-6 pb-16 text-[var(--text-primary)] sm:px-6 lg:pb-24"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="border-t border-b border-[var(--border-light)] py-8">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Dados públicos e canais verificados
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {CREDENTIALS.map((cred) => (
              <div key={cred.title} className="text-center">
                <p className="font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                  {cred.title}
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{cred.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-10">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                Informações da estadia
              </p>
              <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[42px]">
                Perguntas frequentes
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                Respostas objetivas sobre acesso à praia, categorias de hospedagem, lazer incluso,
                gastronomia e eventos.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="w-full rounded-[20px] border border-[var(--border-light)] bg-[var(--bg-page)] px-5 py-8 shadow-sm sm:px-8 sm:py-12">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    className={`border-b border-[var(--border-light)] ${idx === 0 ? "border-t" : ""}`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex min-h-[68px] w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-medium text-[var(--text-primary)] transition hover:text-[var(--accent)] sm:text-[20px]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`relative block h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-[var(--text-primary)]" />
                        <span className="absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-[var(--text-primary)]" />
                      </span>
                    </button>
                    <div className="faq-panel" data-open={isOpen ? "true" : "false"}>
                      <div className="faq-panel-inner">
                        <p className="pb-5 text-base leading-relaxed text-[var(--text-secondary)]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
