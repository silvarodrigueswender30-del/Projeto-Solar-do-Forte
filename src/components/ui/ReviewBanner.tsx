"use client";

import React, { useEffect, useState } from "react";
import { PENDING_CONFIRMATIONS } from "../../config/facts.config";
import { BOOKING_CONFIG } from "../../config/booking.config";

export function ReviewBanner() {
  const [isReview, setIsReview] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("revisao") === "1") {
      setIsReview(true);
    }
  }, []);

  if (!isReview) return null;

  return (
    <aside
      aria-label="Modo de revisão interna"
      className="border-b border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)]"
    >
      <div className="mx-auto max-w-[1440px]">
        <p className="font-semibold">
          MODO REVISÃO (?revisao=1) — Pendências para confirmar antes do lançamento:
        </p>
        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--text-secondary)]">
          {PENDING_CONFIRMATIONS.map((item) => (
            <li key={item}>{item}</li>
          ))}
          {!BOOKING_CONFIG.hotelId && (
            <li>
              Variável NEXT_PUBLIC_OMNIBEES_HOTEL_ID ainda não definida (usando busca geral Omnibees).
            </li>
          )}
        </ul>
      </div>
    </aside>
  );
}
