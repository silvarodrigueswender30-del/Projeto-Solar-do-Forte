"use client";

import React, { useEffect, useRef, useState } from "react";
import { RESORT_FACTS } from "../../config/facts.config";
import { MEDIA_SLOTS } from "../../config/media.config";
import { MediaSlot } from "../ui/MediaSlot";

interface AnimatedStatProps {
  id: "rating" | "area" | "capacity";
  started: boolean;
  reducedMotion: boolean;
}

function formatNumber(id: AnimatedStatProps["id"], progress: number): string {
  if (id === "rating") {
    const val = 4.7 * progress;
    return val.toFixed(1).replace(".", ",");
  }
  if (id === "area") {
    const val = Math.round(20 * progress);
    return `${val} m²`;
  }
  const minVal = Math.max(1, Math.round(2 * progress));
  const maxVal = Math.max(minVal, Math.round(4 * progress));
  return `${minVal} a ${maxVal} pessoas`;
}

function AnimatedStatValue({ id, started, reducedMotion }: AnimatedStatProps) {
  const finalText =
    id === "rating"
      ? RESORT_FACTS.googleNota
      : id === "area"
      ? "20 m²"
      : "2 a 4 pessoas";

  const [display, setDisplay] = useState(finalText);

  useEffect(() => {
    if (!started) return;
    if (reducedMotion) {
      setDisplay(finalText);
      return;
    }

    let frameId = 0;
    const duration = id === "rating" ? 1150 : id === "area" ? 1050 : 950;
    const startTime = performance.now();

    const step = (now: number) => {
      const raw = Math.min(1, (now - startTime) / duration);
      // easeOutCubic para desaceleração suave de cronômetro
      const eased = 1 - Math.pow(1 - raw, 3);
      if (raw >= 1) {
        setDisplay(finalText);
        return;
      }
      setDisplay(formatNumber(id, eased));
      frameId = window.requestAnimationFrame(step);
    };

    setDisplay(formatNumber(id, 0));
    frameId = window.requestAnimationFrame(step);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [id, started, reducedMotion, finalText]);

  return (
    <span className="counter-num font-display text-[40px] leading-none font-medium tracking-[-0.03em] text-[var(--indigo-noturno)] tabular-nums sm:text-[48px]">
      {display}
    </span>
  );
}

const STATS: ReadonlyArray<{ id: "rating" | "area" | "capacity"; label: string }> = [
  {
    id: "rating",
    label: `Nota média no Google Maps, com ${RESORT_FACTS.googleAvaliacoesFormatado} avaliações.`,
  },
  {
    id: "area",
    label: "Flats com cozinha equipada, ar-condicionado e sacada.",
  },
  {
    id: "capacity",
    label: "Capacidade por flat, com cama de casal e cama de solteiro.",
  },
];

export function StatsCounters() {
  const media = MEDIA_SLOTS["stats-arch"];
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Dados do Solar do Forte"
      className="bg-[var(--bg-claro)] px-4 py-16 text-[var(--indigo-noturno)] sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--texto-sobre-claro-suave)]">
            Solar do Forte Flats · Ubatuba
          </p>

          <div className="mt-10 divide-y divide-[var(--linha-sutil)] border-t border-b border-[var(--linha-sutil)]">
            {STATS.map((st) => (
              <div
                key={st.id}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="sm:col-span-5">
                  <AnimatedStatValue
                    id={st.id}
                    started={started}
                    reducedMotion={reducedMotion}
                  />
                </div>
                <p className="text-sm leading-relaxed text-[var(--texto-sobre-claro-suave)] sm:col-span-7">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-[440px] overflow-hidden rounded-t-[220px] rounded-b-[30px] bg-[var(--areia-clara)] sm:h-[540px] lg:h-[600px]">
            <MediaSlot
              src={media.src}
              srcSet={media.srcSet}
              sizes="(max-width: 1023px) 94vw, 50vw"
              alt={media.alt}
              placeholderLabel={media.placeholderLabel}
              tone={media.tone}
              focalPoint={media.focalPoint}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
