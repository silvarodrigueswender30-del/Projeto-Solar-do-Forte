"use client";

import React from "react";
import Link from "next/link";
import { RESORT_FACTS } from "../../config/facts.config";
import { buildOmnibeesUrl, buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { ArrowUpRightIcon, MapPinIcon, WhatsAppIcon } from "../ui/Icons";

const FOOTER_NAV = [
  { href: "/acomodacoes", label: "Acomodações" },
  { href: "/gastronomia", label: "Gastronomia" },
  { href: "/spa-armazen", label: "SPA ArmaZen" },
  { href: "/lazer-e-eco", label: "Lazer e Eco" },
  { href: "/casamentos-e-eventos", label: "Casamentos e Eventos" },
  { href: "/galeria", label: "Galeria" },
  { href: "/localizacao", label: "Localização" },
  { href: "/faq", label: "Perguntas Frequentes" },
];

export function EditorialFooter() {
  return (
    <footer
      data-surface="dark"
      className="bg-[var(--bg-dark)] px-4 pt-14 pb-20 text-[var(--text-inverse)] sm:px-6 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src="/media/logo/solar-do-forte-logo-branca.svg"
              alt="Solar do Forte"
              width={170}
              height={95}
              className="h-14 w-auto"
            />
            <p className="mt-5 max-w-xs text-base leading-relaxed text-[var(--text-inverse-muted)]">
              Solar do Forte: apart-hotel com flats de 20 m², cozinha equipada,
              café da manhã na cobertura e piscina com hidro na Praia da Lagoinha, Ubatuba - SP.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { label: "Instagram", href: RESORT_FACTS.redesSociais.instagram },
                { label: "Facebook", href: RESORT_FACTS.redesSociais.facebook },
                { label: "YouTube", href: RESORT_FACTS.redesSociais.youtube },
                { label: "TikTok", href: RESORT_FACTS.redesSociais.tiktok },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--border-dark)] px-4 py-2 text-sm font-medium text-[var(--text-inverse-muted)] transition hover:border-[var(--accent-on-dark)] hover:text-[var(--text-inverse)]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
              Explorar o resort
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-sm text-[var(--text-inverse)] transition hover:text-[var(--accent-on-dark)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
              Central de Reservas e Endereço
            </p>
            <div className="mt-4 space-y-2 text-sm text-[var(--text-inverse-muted)]">
              <p className="text-base font-medium text-[var(--text-inverse)]">
                Tel e WhatsApp: {RESORT_FACTS.telefoneExibicao}
              </p>
              <p>E-mail: {RESORT_FACTS.emailReservas}</p>
              <p>{RESORT_FACTS.enderecoCompleto}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={buildOmnibeesUrl({ sourceSection: "footer" })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("omnibees_booking_click", "footer")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ambar-solar)] px-5 py-2.5 text-sm font-semibold text-[var(--indigo-noturno)] shadow-[0_8px_24px_rgba(212,144,42,0.30)] transition hover:bg-[var(--dourado-areia)]"
              >
                <span>Reservar estadia</span>
                <ArrowUpRightIcon size={16} />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-source="footer"
                onClick={() => trackConversionEvent("whatsapp_click", "footer")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--borda-secundario-escuro)] bg-transparent px-5 py-2.5 text-sm font-medium text-[var(--marfim)] transition hover:border-[var(--dourado-areia)]"
              >
                <WhatsAppIcon size={16} className="text-[var(--dourado-areia)]" />
                <span>WhatsApp</span>
              </a>
            </div>

            <a
              href={RESORT_FACTS.redesSociais.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[12px] border border-[var(--borda-card-escuro)] bg-[var(--verde-mar-elevado)] px-4 py-2.5 text-sm font-medium text-[var(--texto-sobre-escuro-suave)] transition hover:border-[var(--dourado-areia)] hover:text-[var(--marfim)]"
            >
              <MapPinIcon size={16} className="text-[var(--dourado-areia)]" />
              <span>Abrir rota no Google Maps (Ubatuba - SP)</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[var(--border-dark)] pt-6 text-sm text-[var(--text-inverse-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {RESORT_FACTS.nome}. Todos os direitos reservados.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/faq" className="inline-flex min-h-11 items-center hover:text-[var(--text-inverse)]">
              Condições e FAQ
            </Link>
            <Link href="/localizacao" className="inline-flex min-h-11 items-center hover:text-[var(--text-inverse)]">
              Localização
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
