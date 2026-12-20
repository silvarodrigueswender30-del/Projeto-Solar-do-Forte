"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "cookie_consent_solar_do_forte_v1";

export function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 1500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignora erro de acesso a localStorage em ambientes restritos
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}
    setIsVisible(false);
  };

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "essential_only");
    } catch {}
    setIsVisible(false);
  };

  if (!mounted || !isVisible) return null;

  return (
    <aside
      aria-label="Aviso de Privacidade e Cookies"
      role="region"
      className="fixed right-4 bottom-4 left-4 z-50 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-md"
    >
      <div className="rounded-2xl border border-[#D4902A]/40 bg-[#183F3E]/95 p-5 text-[#F7F1E5] shadow-[0_20px_50px_rgba(16,44,43,0.48)] backdrop-blur-md transition-all">
        <div className="mb-2.5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#D4902A]/35 bg-[#D4902A]/20 text-[#D7B473]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                <path d="M8.5 8.5v.01" />
                <path d="M16 15.5v.01" />
                <path d="M12 12v.01" />
                <path d="M11 17v.01" />
                <path d="M7 14v.01" />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-wide text-[#F7F1E5]">
              Privacidade &amp; Experiência
            </span>
          </div>
          <button
            type="button"
            onClick={handleAcceptEssential}
            aria-label="Fechar aviso de cookies"
            className="cursor-pointer rounded-lg p-1 text-white/65 transition-colors hover:text-white"
          >
            ✕
          </button>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-[#F7F1E5]/85">
          Utilizamos cookies para assegurar o funcionamento do site, melhorar o desempenho de
          navegação e oferecer um atendimento direto e seguro no Solar do Forte, em conformidade
          com a LGPD.
        </p>

        <div className="flex flex-col items-stretch justify-between gap-2.5 pt-1 sm:flex-row sm:items-center">
          <Link
            href="/politica-de-privacidade"
            className="py-1 text-center text-[11px] font-medium text-[#D7B473] underline-offset-2 hover:underline sm:text-left"
          >
            Ler Política de Privacidade
          </Link>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleAcceptEssential}
              className="flex-1 cursor-pointer rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/20 sm:flex-none"
            >
              Apenas Essenciais
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 cursor-pointer rounded-full bg-[#D4902A] px-4 py-2 text-xs font-semibold text-[#1B1A4A] shadow-md transition-all hover:scale-[1.02] hover:bg-[#D7B473] sm:flex-none"
            >
              Aceitar Todos
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
