"use client";

import React, { useState } from "react";
import { WEDDING_DETAILS } from "../../config/facts.config";
import { MEDIA_SLOTS } from "../../config/media.config";
import { ArrowUpRightIcon } from "../ui/Icons";

export function WeddingFilmEmbed() {
  const [loaded, setLoaded] = useState(false);
  const heroVideo = MEDIA_SLOTS["wedding-hero-video"];

  return (
    <section
      aria-label="Filme de casamento realizado em Itamambuca"
      className="py-12 lg:py-16"
    >
      <div
        data-surface="dark"
        className="overflow-hidden rounded-[28px] bg-[var(--ita-color-bg-inverse)] p-6 text-[var(--ita-color-text-inverse)] sm:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ita-color-bg-fill-accent-on-inverse)]">
              Para Ficar na Memória
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[1.12] font-medium tracking-[-0.02em] sm:text-4xl">
              Veja um casamento real celebrado frente ao mar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ita-color-text-inverse-secondary)]">
              Sol, brisa suave do oceano e montanhas contornando a Praia de Itamambuca. Assista ao
              filme completo de celebração realizada no resort ou solicite disponibilidade com
              nossa equipe de eventos.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {!loaded && (
                <button
                  type="button"
                  onClick={() => setLoaded(true)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ita-color-bg-fill-accent-on-inverse)] px-6 py-3 text-sm font-semibold text-[var(--ita-color-bg-inverse)] transition hover:opacity-90"
                >
                  <span>Assistir filme na página</span>
                  <ArrowUpRightIcon size={16} />
                </button>
              )}
              <a
                href={WEDDING_DETAILS.youtubeFilmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--ita-color-border-inverse)] px-5 py-3 text-sm font-medium text-[var(--ita-color-text-inverse)] transition hover:bg-[var(--ita-color-bg-inverse-elevated)]"
              >
                <span>Abrir no YouTube</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-video overflow-hidden rounded-[20px] border border-[var(--ita-color-border-inverse)] bg-[var(--ita-color-bg-inverse-elevated)]">
              {loaded ? (
                <iframe
                  title="Filme oficial de casamento no Itamambuca Eco Resort"
                  src={`https://www.youtube.com/embed/${WEDDING_DETAILS.youtubeFilmId}?autoplay=1&rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setLoaded(true)}
                  aria-label="Carregar e reproduzir filme oficial de casamento no YouTube"
                  className="group relative h-full w-full cursor-pointer text-left"
                >
                  <img
                    src={heroVideo.poster}
                    alt="Capa do filme oficial de casamento no Itamambuca Eco Resort"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-[var(--ita-color-bg-overlay)] transition group-hover:opacity-85"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-[var(--ita-color-bg-page)] px-6 py-3 text-sm font-semibold text-[var(--ita-color-text-primary)] shadow-lg">
                      <span>Reproduzir filme</span>
                      <ArrowUpRightIcon size={16} />
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
