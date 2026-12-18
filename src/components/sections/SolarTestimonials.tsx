"use client";

import React from "react";
import { RichTitle } from "../ui/RichTitle";

const TESTIMONIALS = {
  title: ["Avaliações de quem", "já se *hospedou*"],
  rating: "4,7",
  ratingLabel: "Avaliação no Google Maps",
  lead: "Impressões recorrentes de famílias e casais que passaram dias no Solar do Forte.",
  items: [
    {
      quote:
        "Flats bem cuidados, cozinha equipada que facilita muito a rotina com família e piscina com hidro muito agradável no retorno da praia.",
      author: "Avaliação Google Maps",
      context: "Família · Praia da Lagoinha",
      initials: "GM",
    },
    {
      quote:
        "Ambiente tranquilo, limpo e arborizado, a poucos minutos a pé da praia. O café da manhã na cobertura é um diferencial ótimo.",
      author: "Avaliação Google Maps",
      context: "Casal · Ubatuba",
      initials: "GM",
    },
    {
      quote:
        "Atendimento acolhedor e direto com a equipe. Ótimo custo-benefício para quem busca autonomia e descanso no sul de Ubatuba.",
      author: "Avaliação Google Maps",
      context: "Hóspede recorrente · Google",
      initials: "GM",
    },
  ],
};

export function SolarTestimonials() {
  return (
    <section
      id="depoimentos"
      className="bg-[var(--bg-page)] py-20 text-[var(--text-primary)] sm:py-28"
      aria-label="Depoimentos de hóspedes"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl leading-[1.08] font-medium tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[46px]">
              <RichTitle text={TESTIMONIALS.title[0]} />
              <br />
              <RichTitle text={TESTIMONIALS.title[1]} />
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end lg:text-right">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--linha-sutil)] bg-[var(--areia-clara)] px-4 py-2 text-sm font-medium shadow-xs">
              <span className="tracking-wider text-[var(--ambar-solar)]" aria-hidden="true">
                ★★★★★
              </span>
              <span className="font-semibold text-[var(--text-primary)]">
                {TESTIMONIALS.rating}
              </span>
              <span className="text-[var(--text-secondary)]">
                · {TESTIMONIALS.ratingLabel}
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {TESTIMONIALS.lead}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.items.map((item) => (
            <article
              key={item.author}
              className="flex flex-col justify-between gap-8 rounded-[24px] border border-[var(--linha-sutil)] bg-[var(--areia-clara)] p-7 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div
                  className="text-sm tracking-[0.14em] text-[var(--ambar-solar)]"
                  aria-label="5 de 5 estrelas"
                >
                  ★★★★★
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-primary)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 border-t border-[var(--border-light)] pt-5">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--marfim)] text-xs font-semibold text-[var(--indigo-noturno)]"
                >
                  {item.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {item.context}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
