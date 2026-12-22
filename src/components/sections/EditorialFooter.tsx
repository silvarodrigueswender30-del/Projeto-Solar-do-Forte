"use client";

import React from "react";
import Link from "next/link";
import { RESORT_FACTS } from "../../config/facts.config";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";

const FOOTER_NAV_PRIMARY = [
  { href: "/", label: "Início" },
  { href: "/acomodacoes", label: "Flats de 20 m²" },
  { href: "/lazer", label: "Piscina, cobertura e lazer" },
  { href: "/galeria", label: "Galeria de fotos" },
  { href: "/localizacao", label: "Localização e praias" },
  { href: "/faq", label: "Perguntas frequentes" },
] as const;

export function EditorialFooter() {
  return (
    <footer
      data-surface="dark"
      className="w-full overflow-hidden bg-[#102C2B] text-[#F7F1E5] select-none"
    >
      {/* Faixa superior: marca, navegação e informações práticas */}
      <div className="mx-auto max-w-[1440px] border-b border-white/10 px-5 pt-16 pb-12 sm:px-10 sm:pt-20 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Marca e proposta */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <img
                src="/media/logo/solar-do-forte-logo-branca.svg"
                alt="Solar do Forte Flats"
                width={150}
                height={84}
                className="h-12 w-auto"
              />
            </div>

            <h3 className="font-display text-xl leading-snug font-medium tracking-tight text-[#F7F1E5] sm:text-2xl">
              Hospitalidade de família.
              <br />
              <span className="font-normal text-[#D7B473]">
                Praia da Lagoinha com autonomia e descanso.
              </span>
            </h3>

            <p className="mt-3.5 max-w-sm text-xs leading-relaxed text-[#F7F1E5]/75 sm:text-sm">
              Flats de 20 m² com cozinha equipada, piscina com hidromassagem, jardim e área de
              convivência no sul de Ubatuba, com atendimento direto da equipe.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-source="footer"
                onClick={() => trackConversionEvent("whatsapp_click", "footer_cta")}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#D4902A] px-4 py-2 font-semibold text-[#1B1A4A] shadow-md transition-colors hover:bg-[#D7B473]"
              >
                <span>WhatsApp Oficial</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={RESORT_FACTS.redesSociais.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[#F7F1E5] transition-colors hover:bg-white/20"
              >
                <span>Google Maps ({RESORT_FACTS.googleNota} ★)</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navegação do site */}
          <div className="lg:col-span-4">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7B473]">
              • NAVEGAÇÃO DO SITE
            </span>
            <ul className="space-y-2.5 text-sm font-medium text-[#F7F1E5]/85 sm:text-base">
              {FOOTER_NAV_PRIMARY.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#D4902A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Localização e contato */}
          <div className="space-y-5 text-xs text-[#F7F1E5]/80 sm:text-sm lg:col-span-3">
            <div>
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7B473]">
                • LOCALIZAÇÃO
              </span>
              <p className="font-medium text-[#F7F1E5]">Praia da Lagoinha</p>
              <p className="mt-0.5 text-[#F7F1E5]/75">Rua dos Cravos, 139</p>
              <p className="text-[#F7F1E5]/75">Acesso Condomínio Samola · Ubatuba - SP</p>
              <p className="mt-1 text-[11px] text-[#F7F1E5]/60">CEP 11682-430 · Sul de Ubatuba</p>
            </div>

            <div>
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7B473]">
                • ATENDIMENTO DIRETO
              </span>
              <p className="text-[#F7F1E5]/85">
                WhatsApp 1:{" "}
                <a
                  href={buildWhatsAppUrl(undefined, "primary")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4902A] hover:underline"
                >
                  {RESORT_FACTS.telefoneExibicao}
                </a>
              </p>
              <p className="mt-0.5 text-[#F7F1E5]/85">
                WhatsApp 2:{" "}
                <a
                  href={buildWhatsAppUrl(undefined, "secondary")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4902A] hover:underline"
                >
                  {RESORT_FACTS.telefoneSecundarioExibicao}
                </a>
              </p>
              <p className="mt-1 text-[#F7F1E5]/75">{RESORT_FACTS.emailReservas}</p>
              <a
                href={RESORT_FACTS.redesSociais.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-[11px] text-[#D7B473] underline underline-offset-2 hover:text-[#F7F1E5]"
              >
                Instagram {RESORT_FACTS.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Wordmark monumental em gradiente sobreposto à foto crepuscular fullscreen */}
      <div className="relative mt-4 w-full overflow-hidden">
        <div className="pointer-events-none relative z-20 mx-auto max-w-[1440px] px-4">
          <p
            aria-hidden="true"
            className="bg-gradient-to-b from-[#F7F1E5] via-[#F7F1E5]/85 to-white/10 bg-clip-text text-center font-display text-[11.2vw] leading-[0.82] font-bold tracking-tighter text-transparent uppercase"
          >
            SOLAR DO FORTE
          </p>
        </div>

        {/* Foto fullscreen da fachada iluminada ao crepúsculo */}
        <div className="relative z-10 -mt-[5.5vw] h-[44vh] w-full overflow-hidden sm:h-[62vh]">
          <img
            src="/media/fotos-site/fachada-colina-jardim-crepusculo.webp"
            srcSet="/media/fotos-site/fachada-colina-jardim-crepusculo-800.webp 800w, /media/fotos-site/fachada-colina-jardim-crepusculo.webp 1600w"
            sizes="100vw"
            alt="Fachada iluminada do Solar do Forte no jardim ao crepúsculo na Praia da Lagoinha, Ubatuba."
            width={1600}
            height={1067}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#102C2B] via-[#102C2B]/42 to-[rgba(12,24,23,0.84)]"
          />

          {/* Barra inferior com copyright, links legais e crédito Off Data */}
          <div className="absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-4 text-[11px] text-[#F7F1E5]/85 sm:px-10 md:flex-row lg:px-16">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 md:justify-start">
              <span>
                © {new Date().getFullYear()} Solar do Forte Flats · Praia da Lagoinha, Ubatuba/SP
              </span>
              <span className="hidden text-white/30 sm:inline">|</span>
              <Link
                href="/politica-de-privacidade"
                className="underline underline-offset-2 transition-colors hover:text-[#D4902A]"
              >
                Política de Privacidade
              </Link>
              <Link
                href="/termos-de-uso"
                className="underline underline-offset-2 transition-colors hover:text-[#D4902A]"
              >
                Termos &amp; Regras de Hospedagem
              </Link>
            </div>

            <div className="flex items-center gap-2 text-[#F7F1E5]/80">
              <span>Desenvolvido por</span>
              <a
                href="https://www.offdata.digital/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D4902A] underline underline-offset-2 transition-colors hover:text-[#D7B473]"
              >
                Off Data
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
