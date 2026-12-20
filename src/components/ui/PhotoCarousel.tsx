"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { MediaSlot } from "./MediaSlot";

export interface CarouselPhoto {
  id: string;
  tag: string;
  title: string;
  caption?: string;
  src: string;
  srcSet?: string;
  alt: string;
  focalPoint?: string;
  tone?: "1" | "2" | "3";
}

interface PhotoCarouselProps {
  photos: readonly CarouselPhoto[];
  ariaLabel: string;
  aspectClassName?: string;
}

export function PhotoCarousel({
  photos,
  ariaLabel,
  aspectClassName = "aspect-[4/3] sm:aspect-[16/10]",
}: PhotoCarouselProps) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = photos.length;
  const active = photos[index] || photos[0];

  const prev = useCallback(() => {
    setIndex((curr) => (curr - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setIndex((curr) => (curr + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, prev, next]);

  if (!active) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 42) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <div aria-label={ariaLabel} className="w-full">
      {/* Palco principal */}
      <div
        className={`group relative w-full overflow-hidden rounded-[22px] bg-[var(--bg-dark)] sm:rounded-[26px] ${aspectClassName}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="absolute inset-0">
          <MediaSlot
            src={active.src}
            srcSet={active.srcSet}
            sizes="(max-width: 1023px) 100vw, 66vw"
            alt={active.alt}
            placeholderLabel={active.title}
            tone={active.tone || "1"}
            focalPoint={active.focalPoint || "50% 50%"}
            priority={index === 0}
          />
        </div>

        {/* Scrim localizado apenas na base para leitura da legenda */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[rgba(20,14,10,0.82)] via-[rgba(20,14,10,0.36)] to-transparent"
        />

        {/* Topo: contador + botão ampliar */}
        <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[rgba(20,14,10,0.62)] px-3.5 py-1.5 text-xs font-semibold text-[var(--marfim)] backdrop-blur-md">
            {index + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex min-h-10 items-center rounded-full bg-[rgba(20,14,10,0.62)] px-4 py-1.5 text-xs font-semibold text-[var(--marfim)] backdrop-blur-md transition hover:bg-[rgba(20,14,10,0.84)]"
          >
            Ampliar foto
          </button>
        </div>

        {/* Setas anterior / próximo */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(20,14,10,0.62)] text-lg font-medium text-[var(--marfim)] backdrop-blur-md transition hover:bg-[var(--bg-dark)] sm:left-4"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(20,14,10,0.62)] text-lg font-medium text-[var(--marfim)] backdrop-blur-md transition hover:bg-[var(--bg-dark)] sm:right-4"
            >
              ›
            </button>
          </>
        )}

        {/* Legenda na base */}
        <div className="absolute inset-x-5 bottom-4 z-10 text-left text-[var(--marfim)] sm:inset-x-6 sm:bottom-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dourado-areia)]">
            {active.tag}
          </p>
          <p className="mt-0.5 font-display text-lg font-medium sm:text-xl">
            {active.title}
          </p>
          {active.caption && (
            <p className="mt-1 hidden max-w-2xl text-sm text-white/85 sm:block">
              {active.caption}
            </p>
          )}
        </div>
      </div>

      {/* Faixa de miniaturas interativas */}
      {total > 1 && (
        <div
          className="mt-3 flex gap-2.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Miniaturas da galeria"
        >
          {photos.map((photo, i) => {
            const isActive = i === index;
            return (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ver foto ${i + 1}: ${photo.title}`}
                onClick={() => setIndex(i)}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-[12px] border-2 transition sm:h-20 sm:w-28 ${
                  isActive
                    ? "border-[var(--ambar-solar)] opacity-100"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                <MediaSlot
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes="120px"
                  alt=""
                  placeholderLabel={photo.title}
                  tone={photo.tone || "1"}
                  focalPoint={photo.focalPoint || "50% 50%"}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${active.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(12,10,8,0.92)] p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[var(--marfim)]">
              <span className="text-sm font-medium">
                {index + 1} / {total} · {active.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-[var(--marfim)] hover:bg-white/10"
              >
                Fechar ✕
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-black">
              <MediaSlot
                src={active.src}
                srcSet={active.srcSet}
                sizes="95vw"
                alt={active.alt}
                placeholderLabel={active.title}
                tone={active.tone || "1"}
                focalPoint={active.focalPoint || "50% 50%"}
              />
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white hover:bg-black/85"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white hover:bg-black/85"
                  >
                    ›
                  </button>
                </>
              )}
            </div>
            {active.caption && (
              <p className="text-center text-sm text-white/80">{active.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
