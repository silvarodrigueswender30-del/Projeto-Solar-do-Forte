"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MEDIA_SLOTS } from "../../config/media.config";
import { RESORT_FACTS, WEDDING_DETAILS } from "../../config/facts.config";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { ArrowDownIcon, ArrowUpRightIcon, WhatsAppIcon } from "../ui/Icons";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

export function WeddingHeroVideo() {
  const heroVideo = MEDIA_SLOTS["wedding-hero-video"];
  const videoRef = useRef<HTMLVideoElement>(null);

  // SSR renderiza apenas poster WebP; <video> monta no cliente apos checar viewport, reduced-motion e rede
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mqMob = window.matchMedia("(max-width: 792px)");
    const mqRed = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mountTimer: number | null = null;
    let disposed = false;

    const clearTimer = () => {
      if (mountTimer !== null) {
        window.clearTimeout(mountTimer);
        mountTimer = null;
      }
    };

    const applySrc = () => {
      if (disposed) return;
      const conn = (
        navigator as Navigator & { connection?: NetworkInformationLike }
      ).connection;
      const constrained =
        Boolean(conn?.saveData) ||
        conn?.effectiveType === "slow-2g" ||
        conn?.effectiveType === "2g";

      if (mqRed.matches || constrained) {
        clearTimer();
        if (videoRef.current) {
          videoRef.current.pause();
        }
        setVideoSrc(null);
        return;
      }

      const chosen =
        mqMob.matches && heroVideo.mobileSrc ? heroVideo.mobileSrc : heroVideo.src;
      setVideoSrc((prev) => (prev === chosen ? prev : chosen));
    };

    const scheduleMount = () => {
      clearTimer();
      const mqConn = (
        navigator as Navigator & { connection?: NetworkInformationLike }
      ).connection;
      if (
        mqRed.matches ||
        mqConn?.saveData ||
        mqConn?.effectiveType === "slow-2g" ||
        mqConn?.effectiveType === "2g"
      ) {
        applySrc();
        return;
      }
      // Adia carregamento do MP4 para apos window.load + janela maior no mobile, protegendo o LCP do poster AVIF
      const delayMs = mqMob.matches ? 1600 : 400;
      mountTimer = window.setTimeout(applySrc, delayMs);
    };

    const onLoad = () => scheduleMount();

    if (document.readyState === "complete") {
      scheduleMount();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    mqMob.addEventListener("change", applySrc);
    mqRed.addEventListener("change", applySrc);
    return () => {
      disposed = true;
      clearTimer();
      window.removeEventListener("load", onLoad);
      mqMob.removeEventListener("change", applySrc);
      mqRed.removeEventListener("change", applySrc);
    };
  }, [heroVideo.mobileSrc, heroVideo.src]);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <section
      data-surface="dark"
      aria-label="Casamentos no Itamambuca Eco Resort"
      className="relative flex min-h-[clamp(560px,calc(100svh-var(--header-h,77px)),1004px)] w-full items-end overflow-hidden bg-[var(--ita-color-bg-inverse)] text-[var(--ita-color-text-inverse)]"
    >
      {/* Fundo oficial: poster imediato (LCP/no-JS/save-data/reduced-motion) + video montado apenas no cliente */}
      <div className="absolute inset-0">
        <picture className="block h-full w-full">
          <source
            type="image/avif"
            srcSet="/media/casamentos/casamento-hero-poster-800.avif 800w, /media/casamentos/casamento-hero-poster-1280.avif 1280w"
            sizes="100vw"
          />
          <img
            src={heroVideo.poster}
            alt={heroVideo.alt}
            width={1280}
            height={720}
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        {videoSrc && (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={heroVideo.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        {/* Layer A: Base (8%), Topo (30%->0 em 160px) e Base Inferior para metricas (0% 58% -> 11% 75% -> 60% 85% -> 68% 100%) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: [
              "linear-gradient(180deg, color-mix(in srgb, var(--ita-color-bg-inverse) 30%, transparent) 0px, color-mix(in srgb, var(--ita-color-bg-inverse) 0%, transparent) 160px)",
              "linear-gradient(0deg, color-mix(in srgb, var(--ita-color-bg-inverse) 68%, transparent) 0%, color-mix(in srgb, var(--ita-color-bg-inverse) 60%, transparent) 15%, color-mix(in srgb, var(--ita-color-bg-inverse) 11%, transparent) 25%, transparent 42%)",
              "linear-gradient(0deg, color-mix(in srgb, var(--ita-color-bg-inverse) 8%, transparent) 0%, color-mix(in srgb, var(--ita-color-bg-inverse) 8%, transparent) 100%)",
            ].join(", "),
          }}
        />

        {/* Layer B (Desktop): Scrim localizado apenas na coluna esquerda de texto (teto global <= 72%, centro-direita <= 22%) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, color-mix(in srgb, var(--ita-color-bg-inverse) 60%, transparent) 0%, color-mix(in srgb, var(--ita-color-bg-inverse) 54%, transparent) 18%, color-mix(in srgb, var(--ita-color-bg-inverse) 44%, transparent) 35%, color-mix(in srgb, var(--ita-color-bg-inverse) 34%, transparent) 42%, color-mix(in srgb, var(--ita-color-bg-inverse) 4%, transparent) 45%, transparent 62%)",
            maskImage:
              "linear-gradient(180deg, transparent 0%, transparent 6%, black 13%, black 75%, transparent 82%)",
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, transparent 6%, black 13%, black 75%, transparent 82%)",
          }}
        />

        {/* Layer C (Mobile/Tablet < 1024px): Scrim calibrado para bloco em largura total mantendo teto <= 72% */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--ita-color-bg-inverse) 26%, transparent) 0%, color-mix(in srgb, var(--ita-color-bg-inverse) 48%, transparent) 45%, color-mix(in srgb, var(--ita-color-bg-inverse) 64%, transparent) 100%)",
          }}
        />
      </div>

      {/* Controle discreto de pausa/reproducao (13px, alvo >= 44px) */}
      {videoSrc && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={paused ? "Reproduzir vídeo de fundo" : "Pausar vídeo de fundo"}
          className="absolute top-5 right-4 z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--ita-color-border-inverse)] bg-[var(--ita-color-bg-overlay)] px-4 py-2 text-[13px] font-medium text-[var(--ita-color-text-inverse)] backdrop-blur-md transition hover:bg-[var(--ita-color-bg-inverse)] sm:right-6"
        >
          <span>{paused ? "Reproduzir vídeo" : "Pausar vídeo"}</span>
        </button>
      )}

      {/* Conteudo principal alinhado ao container 1400px, bloco de texto ate 640px a esquerda */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pt-12 pb-8 sm:px-6 sm:pt-14 sm:pb-10 lg:pt-12 lg:pb-10 [@media(max-height:780px)]:pt-8 [@media(max-height:780px)]:pb-6">
        <div className="max-w-[640px]">
          <nav
            aria-label="Breadcrumb"
            className="w-fit text-[13px] font-medium"
            style={{
              color:
                "color-mix(in srgb, var(--ita-color-text-inverse) 70%, transparent)",
            }}
          >
            <Link
              href="/"
              className="transition hover:text-[var(--ita-color-text-inverse)] hover:underline"
            >
              Início
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--ita-color-text-inverse)]">
              Casamentos e Eventos
            </span>
          </nav>

          <p
            className="mt-10 flex w-fit items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--ita-color-text-inverse)] [@media(max-height:700px)]:mt-6"
            style={{
              textShadow:
                "0 1px 20px color-mix(in srgb, var(--ita-color-bg-inverse) 42%, transparent)",
            }}
          >
            <span
              aria-hidden="true"
              className="inline-block h-px w-8 shrink-0 bg-[var(--ita-color-bg-fill-accent-on-inverse)]"
            />
            <span>{WEDDING_DETAILS.eyebrow}</span>
          </p>

          <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(36px,4.4vw,62px)] leading-[1.08] font-medium tracking-[-0.015em] [word-spacing:0.04em] [text-wrap:balance] text-[var(--ita-color-text-inverse)]">
            {WEDDING_DETAILS.heroTitle}
          </h1>

          <p
            className="mt-6 max-w-[52ch] text-[clamp(16px,1.3vw,18px)] leading-[1.65] font-normal [@media(max-height:700px)]:mt-4"
            style={{
              color:
                "color-mix(in srgb, var(--ita-color-text-inverse) 92%, transparent)",
              textShadow:
                "0 1px 20px color-mix(in srgb, var(--ita-color-bg-inverse) 42%, transparent)",
            }}
          >
            {WEDDING_DETAILS.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2.5 [@media(max-height:700px)]:mt-5">
            <a
              href="#orcamento"
              onClick={() =>
                trackConversionEvent("orcamento_click", "wedding_hero")
              }
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--ita-color-bg-fill-accent-on-inverse)] px-5 text-[15px] font-semibold text-[var(--ita-color-bg-inverse)] transition hover:opacity-90"
            >
              <span>Solicitar orçamento</span>
              <ArrowDownIcon size={16} />
            </a>

            <a
              href={buildWhatsAppUrl(
                "Olá. Gostaria de consultar datas e orçamento para casamento no Itamambuca Eco Resort."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("whatsapp_click", "wedding_hero")
              }
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--ita-color-border-inverse)] bg-[color-mix(in_srgb,var(--ita-color-bg-inverse)_38%,transparent)] px-4 text-[15px] font-medium text-[var(--ita-color-text-inverse)] backdrop-blur-md transition hover:bg-[var(--ita-color-bg-inverse-elevated)]"
            >
              <WhatsAppIcon
                size={16}
                className="text-[var(--ita-color-bg-fill-accent-on-inverse)]"
              />
              <span>WhatsApp {RESORT_FACTS.telefoneExibicao}</span>
            </a>

            <a
              href="#galeria-casamentos"
              className="inline-flex min-h-11 items-center gap-1.5 px-1 text-[15px] font-medium whitespace-nowrap text-[var(--ita-color-text-inverse)] decoration-1 underline-offset-4 transition hover:underline"
            >
              <span>Ver fotos das cerimônias</span>
              <ArrowUpRightIcon size={15} />
            </a>
          </div>
        </div>

        <dl className="mt-14 grid w-full grid-cols-2 items-end gap-x-6 gap-y-5 border-t border-[var(--ita-color-border-inverse)] pt-5 lg:grid-cols-4 [@media(max-height:700px)]:mt-8">
          {WEDDING_DETAILS.statsBar.map((item) => (
            <div key={item.label}>
              <dt
                className="text-[13px] font-medium uppercase tracking-[0.1em]"
                style={{
                  color:
                    "color-mix(in srgb, var(--ita-color-text-inverse) 75%, transparent)",
                }}
              >
                {item.label}
              </dt>
              <dd className="mt-1.5 font-display text-[clamp(18px,1.6vw,22px)] leading-tight font-medium text-[var(--ita-color-text-inverse)] lg:whitespace-nowrap">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
