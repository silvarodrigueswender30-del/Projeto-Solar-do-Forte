"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { buildOmnibeesUrl, trackConversionEvent } from "../../config/booking.config";
import { RESORT_FACTS } from "../../config/facts.config";
import {
  ArrowUpRightIcon,
  CloseIcon,
  MapPinIcon,
  MenuLinesIcon,
} from "../ui/Icons";

interface InternalHeaderProps {
  currentPath: string;
  ctaVariant?: "reservar" | "orcamento";
}

const HEADER_LINKS = [
  { href: "/acomodacoes", label: "Acomodações" },
  { href: "/gastronomia", label: "Gastronomia" },
  { href: "/spa-armazen", label: "SPA ArmaZen" },
  { href: "/lazer-e-eco", label: "Lazer e Eco" },
  { href: "/casamentos-e-eventos", label: "Casamentos" },
  { href: "/localizacao", label: "Localização" },
];

const DRAWER_NAV_LINKS = [
  { href: "/acomodacoes", label: "Acomodações (Hotel, Hostel e Camping)" },
  { href: "/gastronomia", label: "Gastronomia (Taioba e Bares)" },
  { href: "/spa-armazen", label: "SPA ArmaZen" },
  { href: "/lazer-e-eco", label: "Lazer, Piscinas e Centro Náutico" },
  { href: "/casamentos-e-eventos", label: "Casamentos e Eventos" },
  { href: "/galeria", label: "Galeria" },
  { href: "/localizacao", label: "Localização em Itamambuca" },
  { href: "/faq", label: "Perguntas Frequentes" },
];

export function InternalHeader({
  currentPath,
  ctaVariant = "reservar",
}: InternalHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Mede e publica --header-h real no documento para a hero ocupar 100svh - --header-h
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const syncHeight = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty("--header-h", `${h}px`);
      }
    };

    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    window.addEventListener("resize", syncHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncHeight);
    };
  }, []);

  // Foco preso no drawer mobile, ESC fecha e devolve foco ao botao disparador
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        requestAnimationFrame(() => {
          menuBtnRef.current?.focus();
        });
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (e.key !== "Tab") return;
      const panel = drawerPanelRef.current;
      if (!panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((node) => node.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first || !panel.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!active || active === last || !panel.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className="border-b border-[var(--border-light)] bg-[var(--bg-page)]"
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6">
          <Link href="/" aria-label="Itamambuca Eco Resort — Página inicial">
            <img
              src="/media/logo/solar-do-forte-logo-escura.svg"
              alt="Solar do Forte"
              width={148}
              height={83}
              className="h-12 w-auto"
            />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-6 text-sm font-medium lg:flex"
          >
            {HEADER_LINKS.map((item) => {
              const isActive =
                currentPath === item.href ||
                (item.href === "/acomodacoes" &&
                  currentPath.startsWith("/acomodacoes/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "font-semibold text-[var(--accent)]"
                      : "transition hover:text-[var(--accent)]"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/localizacao"
              aria-label="Localização"
              className="hidden h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:opacity-80 sm:flex"
            >
              <MapPinIcon size={18} />
            </Link>

            {ctaVariant === "orcamento" ? (
              <a
                href="#orcamento"
                onClick={() =>
                  trackConversionEvent("orcamento_click", "wedding_header")
                }
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ita-color-bg-fill-primary)] px-5 py-2.5 text-sm font-medium text-[var(--ita-color-text-on-primary)] transition hover:bg-[var(--ita-color-bg-fill-primary-hover)]"
              >
                <span>Orçamento</span>
                <ArrowUpRightIcon size={16} />
              </a>
            ) : (
              <a
                href={buildOmnibeesUrl({ sourceSection: currentPath })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent(
                    "omnibees_booking_click",
                    `header_${currentPath}`
                  )
                }
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ita-color-bg-fill-primary)] px-5 py-2.5 text-sm font-medium text-[var(--ita-color-text-on-primary)] transition hover:bg-[var(--ita-color-bg-fill-primary-hover)]"
              >
                <span>Reservar</span>
                <ArrowUpRightIcon size={16} />
              </a>
            )}

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              aria-controls="internal-nav-drawer"
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:opacity-80 lg:hidden"
            >
              <MenuLinesIcon size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Drawer Mobile (< 1024px) com mesma navegacao principal da Home */}
      {menuOpen && (
        <div
          id="internal-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-[888] flex justify-end bg-[var(--ita-color-bg-overlay)] backdrop-blur-[15px]"
          onClick={() => setMenuOpen(false)}
        >
          <div
            ref={drawerPanelRef}
            data-surface="dark"
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-[var(--bg-dark)] p-6 text-[var(--text-inverse)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between">
                <img
                  src="/brand/logo-itamambuca-mono-light.svg"
                  alt="Itamambuca Eco Resort"
                  width={136}
                  height={42}
                  className="h-9 w-auto"
                />
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-dark)] text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
                >
                  <CloseIcon size={24} />
                </button>
              </div>

              <ul className="mt-8 space-y-2">
                {DRAWER_NAV_LINKS.map((item) => {
                  const isActive =
                    currentPath === item.href ||
                    (item.href === "/acomodacoes" &&
                      currentPath.startsWith("/acomodacoes/"));
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`flex min-h-11 items-center justify-between border-b border-[var(--border-dark)] py-2.5 text-base font-medium transition sm:text-lg ${
                          isActive
                            ? "text-[var(--accent-on-dark)]"
                            : "text-[var(--text-inverse)] hover:text-[var(--accent-on-dark)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRightIcon size={18} />
                      </Link>
                    </li>
                  );
                })}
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
              {ctaVariant === "orcamento" ? (
                <a
                  href="#orcamento"
                  onClick={() => {
                    trackConversionEvent("orcamento_click", "wedding_drawer");
                    setMenuOpen(false);
                  }}
                  className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--accent-on-dark)] px-6 py-3 font-medium text-[var(--bg-dark)] transition hover:opacity-90"
                >
                  Solicitar orçamento
                </a>
              ) : (
                <a
                  href={buildOmnibeesUrl({ sourceSection: `${currentPath}_drawer` })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent(
                      "omnibees_booking_click",
                      `drawer_${currentPath}`
                    )
                  }
                  className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--accent-on-dark)] px-6 py-3 font-medium text-[var(--bg-dark)] transition hover:opacity-90"
                >
                  Consultar disponibilidade
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
