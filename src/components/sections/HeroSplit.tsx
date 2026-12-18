"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { RESORT_FACTS } from "../../config/facts.config";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  CloseIcon,
  MapPinIcon,
  MenuLinesIcon,
} from "../ui/Icons";
import { BookingModal } from "../ui/BookingModal";
import { HeroVideoBackground } from "../ui/HeroVideoBackground";
import { RichTitle } from "../ui/RichTitle";

const NAV_LINKS = [
  { href: "/#essencia", label: "Sobre a Pousada" },
  { href: "/acomodacoes", label: "Acomodações (Hotel, Hostel e Camping)" },
  { href: "/gastronomia", label: "Gastronomia (Taioba e Bares)" },
  { href: "/spa-armazen", label: "SPA ArmaZen" },
  { href: "/lazer-e-eco", label: "Lazer, Piscinas e Centro Náutico" },
  { href: "/casamentos-e-eventos", label: "Casamentos e Eventos" },
  { href: "/galeria", label: "Galeria" },
  { href: "/localizacao", label: "Localização em Itamambuca" },
  { href: "/faq", label: "Perguntas Frequentes" },
];

// H1 em exatamente 3 linhas
const HERO_H1_LINES = [
  "Em Ubatuba,",
  "o descanso começa",
  "na *Lagoinha*.",
] as const;

export function HeroSplit() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <section
      id="topo"
      data-surface="dark"
      className="relative overflow-hidden bg-[var(--hero-scrim)] text-[var(--text-inverse)]"
      aria-label="Apresentação"
    >
      <div className="solar-hero-root relative min-h-[max(640px,min(100svh,900px))] w-full overflow-hidden">
        {/* Vídeo Full HD desktop / vertical dedicado mobile (sem alteração no color grade) */}
        <HeroVideoBackground />

        {/* Conteúdo sobre o vídeo em grade de 12 colunas (margem 64px no desktop) */}
        <div className="relative z-10 mx-auto flex min-h-[max(640px,min(100svh,900px))] max-w-[1440px] flex-col justify-between px-6 pt-5 pb-[max(24px,env(safe-area-inset-bottom))] md:px-10 md:pb-12 lg:px-16 lg:pt-6 lg:pb-12">
          {/* Header superior (colunas 1 a 12) */}
          <header className="grid grid-cols-12 items-center gap-4">
            <div className="col-span-5 flex items-center lg:col-span-4">
              <Link
                href="/"
                aria-label="Solar do Forte — Página inicial"
                className="hero-control-enter inline-flex min-h-11 items-center"
                style={{ ["--ctrl-delay" as string]: "0ms" }}
              >
                <img
                  src="/media/logo/solar-do-forte-logo-branca-sol-laranja.svg"
                  alt="Solar do Forte"
                  width={142}
                  height={80}
                  className="hero-logo"
                />
              </Link>
            </div>

            <div className="col-span-7 flex items-center justify-end gap-3 lg:col-span-8">
              {/* Bloco superior direito em vidro neutro */}
              <div className="hero-btn-glass hidden min-h-11 flex-col justify-center rounded-[10px] px-3.5 py-1.5 text-right text-xs leading-tight font-medium lg:flex">
                <span className="block opacity-90">Apart-hotel</span>
                <span>Flats de 20 m² · Lagoinha</span>
              </div>

              <nav aria-label="Ações rápidas do topo" className="flex items-center gap-2.5">
                <Link
                  href="/localizacao"
                  aria-label="Ver localização"
                  className="hero-control-enter hero-btn-glass flex h-11 w-11 items-center justify-center rounded-[10px] transition"
                  style={{ ["--ctrl-delay" as string]: "80ms" }}
                >
                  <MapPinIcon size={19} />
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Abrir menu de navegação"
                  aria-expanded={menuOpen}
                  className="hero-control-enter hero-btn-glass flex h-11 w-11 items-center justify-center rounded-[10px] transition"
                  style={{ ["--ctrl-delay" as string]: "140ms" }}
                >
                  <MenuLinesIcon size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="hero-control-enter hero-btn-glass hidden min-h-11 items-center rounded-[10px] px-4 text-sm font-medium transition sm:inline-flex"
                  style={{ ["--ctrl-delay" as string]: "200ms" }}
                >
                  Consultar datas
                </button>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-source="hero"
                  onClick={() => trackConversionEvent("whatsapp_click", "hero_card")}
                  aria-label="Falar com a reserva no WhatsApp"
                  className="hero-control-enter hero-btn-glass-accent hidden h-11 w-11 items-center justify-center rounded-full transition lg:flex"
                  style={{ ["--ctrl-delay" as string]: "240ms" }}
                >
                  <ArrowUpRightIcon size={18} />
                </a>
              </nav>
            </div>
          </header>

          {/* H1 alinhado à esquerda (colunas 1-6, ~31%-53% altura desktop, ~40% mobile) */}
          <div className="my-auto pt-2 pb-8 md:pt-4 md:pb-12 lg:my-0 lg:p-0 lg:absolute lg:top-[31%] lg:left-16 lg:w-auto lg:max-w-[56%]">
            <h1 className="hero-h1-left">
              {HERO_H1_LINES.map((line, i) => (
                <span key={line} className="hero-h1-line">
                  <span
                    className="hero-line"
                    style={{ ["--line-delay" as string]: `${140 + i * 90}ms` }}
                  >
                    <RichTitle text={line} />
                  </span>
                </span>
              ))}
            </h1>
          </div>

          {/* Marcação 1 (canto inferior esquerdo): eyebrow intencional em laranja-sol com filete */}
          <p className="hidden items-center gap-3 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--laranja-sol)] drop-shadow-sm lg:flex lg:absolute lg:bottom-[max(72px,11%)] lg:left-16">
            <span>Reserva Direta</span>
            <span aria-hidden="true" className="inline-block h-px w-7 bg-[var(--laranja-sol)]" />
          </p>

          {/* Marcação 2 + Botão Falar no WhatsApp (left 29%, mesma base do card à direita) */}
          <div className="flex flex-col gap-3 lg:contents">
            <div className="flex flex-col gap-3 lg:absolute lg:bottom-[max(44px,7%)] lg:left-[29%] lg:gap-4">
              <p className="hero-sub">
                Flats de 20 m² com cozinha completa e piscina com hidro, para 2 a 4 pessoas.
              </p>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="hero-control-enter hero-btn-primary group inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-full py-2 pr-5 pl-2 text-base shadow-lg transition md:w-fit md:justify-start md:pr-6"
                style={{ ["--ctrl-delay" as string]: "440ms" }}
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--indigo-noturno)] text-[var(--marfim)] transition-transform duration-300 group-hover:scale-105">
                    <CalendarIcon size={17} />
                  </span>
                  <span>Falar no WhatsApp</span>
                </span>
              </button>
            </div>

            <div className="lg:absolute lg:bottom-[max(44px,7%)] lg:right-16">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="hero-control-enter hero-card-simular group flex h-[54px] w-full items-center justify-between gap-2 rounded-[14px] px-4 text-left shadow-lg transition md:h-[78px] md:w-auto md:min-w-[190px] md:rounded-[20px]"
                style={{ ["--ctrl-delay" as string]: "560ms" }}
              >
                <span className="text-sm leading-tight font-medium">
                  Simular
                  <br className="hidden md:inline" />
                  <span className="md:hidden"> </span>
                  estadia
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ambar-solar)] text-[var(--indigo-noturno)] transition-transform duration-300 group-hover:translate-y-0.5">
                  <ArrowDownIcon size={16} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Drawer Acessivel */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-[888] flex justify-end bg-[var(--ita-color-bg-overlay)] backdrop-blur-[15px]"
          onClick={() => setMenuOpen(false)}
        >
          <div
            data-surface="dark"
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-[var(--bg-dark)] p-6 text-[var(--text-inverse)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between">
                <img
                  src="/media/logo/solar-do-forte-logo-branca.svg"
                  alt="Solar do Forte"
                  width={136}
                  height={76}
                  className="h-12 w-auto"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-dark)] text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
                >
                  <CloseIcon size={20} />
                </button>
              </div>

              <ul className="mt-8 space-y-2">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-11 items-center justify-between border-b border-[var(--border-dark)] py-2.5 text-base font-medium text-[var(--text-inverse)] transition hover:text-[var(--accent-on-dark)] sm:text-lg"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRightIcon size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3 border-t border-[var(--border-dark)] pt-5 text-sm text-[var(--text-inverse-muted)]">
              <p>{RESORT_FACTS.enderecoCompleto}</p>
              <p>
                Tel e WhatsApp:{" "}
                <strong className="text-[var(--text-inverse)]">
                  {RESORT_FACTS.telefoneExibicao}
                </strong>
              </p>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setBookingOpen(true);
                }}
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--ambar-solar)] px-6 py-3 font-semibold text-[var(--indigo-noturno)] shadow-[0_8px_24px_rgba(212,144,42,0.30)] transition hover:bg-[var(--dourado-areia)]"
              >
                Consultar disponibilidade
              </button>
            </div>
          </div>
        </div>
      )}

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        sourceSection="hero"
      />
    </section>
  );
}
