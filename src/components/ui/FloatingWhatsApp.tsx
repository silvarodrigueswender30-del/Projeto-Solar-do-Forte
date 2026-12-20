"use client";

import React, { useEffect, useState } from "react";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";

export function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setShowTooltip(true);
    }, 3800);
    return () => clearTimeout(timer);
  }, [dismissed]);

  const whatsappUrl = buildWhatsAppUrl(
    "Olá! Estou no site do Solar do Forte e gostaria de consultar disponibilidade e condições de reserva direta."
  );

  return (
    <div className="fixed right-5 bottom-6 z-40 flex flex-col items-end sm:right-8 sm:bottom-8">
      {/* Balão interativo de atendimento direto (estilo Eliiy Zita) */}
      {showTooltip && (
        <div className="relative mb-3 max-w-[270px] rounded-2xl border border-[#E5DEC9] bg-white p-3.5 text-[#183F3E] shadow-2xl sm:max-w-[310px] sm:p-4">
          <button
            type="button"
            onClick={() => {
              setShowTooltip(false);
              setDismissed(true);
            }}
            aria-label="Fechar mensagem do WhatsApp"
            className="absolute top-2 right-2 cursor-pointer p-1 text-xs text-[#6B7A75] hover:text-[#183F3E]"
          >
            ✕
          </button>
          <div className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-1 h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-[#157d40]"
            />
            <div>
              <p className="pr-4 text-xs leading-tight font-semibold text-[#183F3E]">
                Reserve direto com o Solar do Forte!
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#475450]">
                Fale direto com a equipe pelo WhatsApp e consulte datas e condições sem taxas de
                intermediários.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("whatsapp_click", "floating_tooltip")}
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#183F3E] underline hover:text-[#157d40]"
              >
                <span>Chamar agora no WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          {/* Ponta da seta do balão */}
          <div
            aria-hidden="true"
            className="absolute right-6 -bottom-2 h-3.5 w-3.5 rotate-45 border-r border-b border-[#E5DEC9] bg-white"
          />
        </div>
      )}

      {/* Botão flutuante circular verde WhatsApp com pulso */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-wa-source="floating"
        onClick={() => trackConversionEvent("whatsapp_click", "floating_button")}
        aria-label="Falar com o Solar do Forte pelo WhatsApp oficial"
        className="group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl ring-4 ring-[#25D366]/20 transition-all duration-300 hover:scale-110 active:scale-95 sm:h-16 sm:w-16"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25"
        />
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="relative z-10 transition-transform duration-300 group-hover:rotate-6"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>
    </div>
  );
}
