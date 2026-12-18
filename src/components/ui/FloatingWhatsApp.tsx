"use client";

import React, { useEffect, useState } from "react";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      data-wa-source="floating"
      onClick={() => trackConversionEvent("whatsapp_click", "floating_button")}
      aria-label="Falar com a Central de Reservas no WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[var(--borda-secundario-escuro)] bg-[var(--verde-mar-profundo)] px-4 py-3 text-sm font-medium text-[var(--marfim)] shadow-xl transition hover:scale-[1.03] hover:border-[var(--dourado-areia)]"
    >
      <WhatsAppIcon size={19} className="text-[var(--dourado-areia)]" />
      <span className="hidden sm:inline">Falar com a reserva</span>
    </a>
  );
}
