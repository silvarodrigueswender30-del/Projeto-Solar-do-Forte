"use client";

import React, { useState } from "react";
import { WEDDING_GALLERIES } from "../../config/media.config";
import { RoomGallery } from "../acomodacoes/RoomGallery";

export function WeddingGalleryTabs() {
  const [activeTab, setActiveTab] = useState<"cerimonias" | "recepcao">("cerimonias");
  const photos = WEDDING_GALLERIES[activeTab];

  return (
    <section
      id="galeria-casamentos"
      aria-label="Galeria real de casamentos no Itamambuca Eco Resort"
      className="py-14 lg:py-20"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-light)] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Registro Real no Resort
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            Cerimônias no deck e recepções no Espaço Taioba
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Categorias da galeria de casamentos"
          className="inline-flex flex-wrap gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "cerimonias"}
            onClick={() => setActiveTab("cerimonias")}
            className={`min-h-11 rounded-full px-5 py-2 text-sm font-medium transition ${
              activeTab === "cerimonias"
                ? "bg-[var(--ita-color-bg-fill-primary)] text-[var(--ita-color-text-on-primary)]"
                : "text-[var(--text-primary)] hover:bg-[var(--ita-color-bg-surface-secondary)]"
            }`}
          >
            Cerimônias (6)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "recepcao"}
            onClick={() => setActiveTab("recepcao")}
            className={`min-h-11 rounded-full px-5 py-2 text-sm font-medium transition ${
              activeTab === "recepcao"
                ? "bg-[var(--ita-color-bg-fill-primary)] text-[var(--ita-color-text-on-primary)]"
                : "text-[var(--text-primary)] hover:bg-[var(--ita-color-bg-surface-secondary)]"
            }`}
          >
            Recepção dos convidados (6)
          </button>
        </div>
      </div>

      <div className="mt-8" role="tabpanel">
        <RoomGallery photos={photos} />
      </div>
    </section>
  );
}
