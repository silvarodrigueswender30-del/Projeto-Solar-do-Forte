"use client";

import React from "react";

const MARQUEE_ITEMS = [
  "Praia da Lagoinha",
  "Flats 20 m²",
  "Cozinha equipada",
  "Piscina com hidro",
  "Área verde e jardim",
  "Atendimento direto",
];

function MarqueeGlyph({ index }: { index: number }) {
  const kind = index % 6;
  return (
    <svg width="15" height="15" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {kind === 0 && (
        <rect x="3" y="3" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" />
      )}
      {kind === 1 && (
        <path d="M9 2.5L15.5 9L9 15.5L2.5 9L9 2.5Z" stroke="currentColor" strokeWidth="1.5" />
      )}
      {kind === 2 && (
        <path d="M9 3V15M3 9H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
      {kind === 3 && <circle cx="9" cy="9" r="4.5" fill="currentColor" opacity="0.6" />}
      {kind === 4 && <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />}
      {kind === 5 && (
        <path d="M9 3.2L15 14H3L9 3.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export function SolarLogoMarquee() {
  return (
    <div className="solar-marquee-wrap" aria-label="Destaques e parceiros">
      <div className="solar-marquee-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((name, i) => (
          <div key={`${name}-${i}`} className="solar-marquee-item">
            <MarqueeGlyph index={i} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
