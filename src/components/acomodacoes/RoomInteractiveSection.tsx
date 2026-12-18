"use client";

import React, { useState } from "react";
import type { RoomDetailSpec } from "../../config/facts.config";
import { CheckIcon } from "../ui/Icons";
import { RoomBookingCard } from "./RoomBookingCard";
import { GalleryPhotoItem, RoomGallery } from "./RoomGallery";

interface RoomInteractiveSectionProps {
  spec: RoomDetailSpec;
  primaryPhotos: readonly GalleryPhotoItem[];
  variantPhotos?: readonly GalleryPhotoItem[];
}

export function RoomInteractiveSection({
  spec,
  primaryPhotos,
  variantPhotos = [],
}: RoomInteractiveSectionProps) {
  const [useVariant, setUseVariant] = useState(false);

  const hasVariant = Boolean(spec.variante && variantPhotos.length > 0);
  const v = useVariant && spec.variante ? spec.variante : null;

  const activeTitle = v ? v.tituloVariante : spec.titulo;
  const activeMetragem = v ? v.metragem : spec.metragem;
  const activeCapacidade = v ? v.capacidade : spec.capacidade;
  const activeMaxGuests = v ? v.maxGuests : spec.maxGuests;
  const activeCamas = v ? v.camas : spec.camas;
  const activePhotos = v && variantPhotos.length > 0 ? variantPhotos : primaryPhotos;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Coluna principal: abas, ficha tecnica, galeria AVIF e comodidades */}
      <div className="space-y-10 lg:col-span-7 xl:col-span-8">
        {hasVariant && spec.variante && (
          <div
            role="tablist"
            aria-label={`Plantas disponíveis para ${spec.titulo}`}
            className="flex flex-wrap gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!useVariant}
              onClick={() => setUseVariant(false)}
              className={`min-h-11 rounded-full px-5 py-2 text-sm font-medium transition ${
                !useVariant
                  ? "bg-[var(--bg-dark)] text-[var(--text-inverse)]"
                  : "border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--text-inverse)]"
              }`}
            >
              {spec.variante.tituloTabPrincipal}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={useVariant}
              onClick={() => setUseVariant(true)}
              className={`min-h-11 rounded-full px-5 py-2 text-sm font-medium transition ${
                useVariant
                  ? "bg-[var(--bg-dark)] text-[var(--text-inverse)]"
                  : "border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--text-inverse)]"
              }`}
            >
              {spec.variante.tituloTabVariante}
            </button>
          </div>
        )}

        {/* Faixa factual de especificacoes */}
        <div className="grid grid-cols-2 gap-4 rounded-[20px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-5 sm:grid-cols-4">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Área interna
            </span>
            <span className="mt-1 block font-display text-xl font-medium text-[var(--text-primary)]">
              {activeMetragem}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Capacidade
            </span>
            <span className="mt-1 block font-display text-xl font-medium text-[var(--text-primary)]">
              {activeCapacidade}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Vista
            </span>
            <span className="mt-1 block font-display text-xl font-medium text-[var(--text-primary)]">
              {spec.vista}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Configuração
            </span>
            <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">
              {activeCamas}
            </span>
          </div>
        </div>

        {/* Descricao da planta selecionada */}
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
            Sobre a {activeTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {v ? v.descricao : spec.descricaoCompleta}
          </p>
          {v && (
            <ul className="mt-4 space-y-2">
              {v.diferenciais.map((dif) => (
                <li
                  key={dif}
                  className="flex items-start gap-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>{dif}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Galeria real AVIF + Lightbox */}
        <RoomGallery photos={activePhotos} title={`Fotos reais — ${activeTitle}`} />

        {/* Lista de comodidades */}
        <div className="rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
            Comodidades da acomodação
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {spec.comodidades.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-base text-[var(--text-primary)]"
              >
                <CheckIcon size={18} className="mt-1 shrink-0 text-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Coluna lateral: widget de agendamento da suite */}
      <div className="lg:col-span-5 xl:col-span-4">
        <RoomBookingCard
          roomTitle={activeTitle}
          roomSlug={v ? v.id : spec.slug}
          metragem={activeMetragem}
          capacidade={activeCapacidade}
          maxGuests={activeMaxGuests}
          observacoes={spec.observacoesReserva}
        />
      </div>
    </div>
  );
}
