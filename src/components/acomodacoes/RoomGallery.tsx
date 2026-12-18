"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "../ui/Icons";

export interface GalleryPhotoItem {
  id: string;
  src: string;
  src800: string;
  alt: string;
}

interface RoomGalleryProps {
  photos: readonly GalleryPhotoItem[];
  title?: string;
}

export function RoomGallery({ photos, title = "Galeria de fotos reais" }: RoomGalleryProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, photos.length]);

  if (!photos.length) return null;

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <div aria-label={title}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
          {title}
        </h2>
        <span className="text-sm text-[var(--text-secondary)]">
          {photos.length} {photos.length === 1 ? "foto" : "fotos"} em alta resolução
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {photos.map((photo, idx) => {
          const isLead = idx === 0 && photos.length > 2;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Ampliar foto ${idx + 1} de ${photos.length}: ${photo.alt}`}
              className={`group relative overflow-hidden rounded-[20px] border border-[var(--border-light)] bg-[var(--bg-dark)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isLead ? "h-72 sm:col-span-2 sm:h-[420px]" : "h-60 sm:h-64"
              }`}
            >
              <img
                src={photo.src}
                srcSet={`${photo.src800} 800w, ${photo.src} 1600w`}
                sizes={isLead ? "(max-width: 767px) 100vw, 66vw" : "(max-width: 767px) 100vw, 33vw"}
                alt={photo.alt}
                loading={idx < 2 ? "eager" : "lazy"}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-[var(--ita-color-bg-overlay)] px-3 py-1 text-xs font-medium text-[var(--ita-color-text-inverse)] opacity-90 transition group-hover:opacity-100">
                Ampliar ({idx + 1}/{photos.length})
              </span>
            </button>
          );
        })}
      </div>

      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activePhoto.alt}`}
          className="fixed inset-0 z-[950] flex flex-col items-center justify-center bg-[var(--ita-color-bg-inverse)] p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between gap-4 text-[var(--ita-color-text-inverse)]">
              <span className="text-sm font-medium">
                {lightboxIdx + 1} de {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Fechar visualização da foto"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--ita-color-border-inverse)] bg-[var(--ita-color-bg-overlay)] text-[var(--ita-color-text-inverse)] transition hover:bg-[var(--ita-color-bg-inverse-elevated)]"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[20px] bg-[var(--ita-color-bg-inverse-elevated)]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)
                    }
                    aria-label="Foto anterior"
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--ita-color-border-inverse)] bg-[var(--ita-color-bg-overlay)] text-[var(--ita-color-text-inverse)] transition hover:bg-[var(--ita-color-bg-inverse)]"
                  >
                    <ChevronLeftIcon size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                    aria-label="Próxima foto"
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--ita-color-border-inverse)] bg-[var(--ita-color-bg-overlay)] text-[var(--ita-color-text-inverse)] transition hover:bg-[var(--ita-color-bg-inverse)]"
                  >
                    <ChevronRightIcon size={20} />
                  </button>
                </>
              )}
            </div>

            <p className="mt-3 text-center text-sm text-[var(--ita-color-text-inverse-secondary)]">{activePhoto.alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}
