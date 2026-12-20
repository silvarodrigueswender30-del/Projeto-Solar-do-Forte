"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { MOSAIC_CARDS } from "../../config/media.config";
import { useDesktopGsap } from "../../lib/useDesktopGsap";
import { ArrowUpRightIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";
import { BookingModal } from "../ui/BookingModal";

export function ExperienceMosaic() {
  const rootRef = useRef<HTMLElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useDesktopGsap(1241, (gsap) => {
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(".mosaic-grid", {
        opacity: 0.92,
        y: 44,
        duration: 0.8,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".mosaic-grid", start: "top 88%", once: true },
      });
      gsap.to(".mosaic-col-parallax-mid", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: ".mosaic-grid",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(".mosaic-col-parallax-center", {
        y: -44,
        ease: "none",
        scrollTrigger: {
          trigger: ".mosaic-grid",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, el);
    return () => ctx.revert();
  });

  const columns = [1, 2, 3, 4, 5].map((colNum) =>
    MOSAIC_CARDS.filter((c) => c.col === colNum)
  );

  return (
    <section
      ref={rootRef}
      aria-label="Galeria de ambientes do Solar do Forte"
      className="overflow-hidden bg-[var(--bg-surface)] px-4 pt-16 pb-20 text-[var(--text-primary)] sm:px-6 lg:pt-24 lg:pb-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Galeria do apart-hotel
          </p>
          <h2 className="mt-2 font-display text-[34px] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[44px] lg:text-[48px]">
            Ambientes entre o jardim e a piscina
          </h2>
        </div>

        {/* Mosaico 5 colunas fiel as medidas (padding-top seguro contra sobreposicao de titulo) */}
        <div className="mosaic-grid mt-16">
          {columns.map((cards, colIdx) => {
            const parallaxClass =
              colIdx === 2
                ? "mosaic-col-parallax-center"
                : colIdx === 1 || colIdx === 3
                ? "mosaic-col-parallax-mid"
                : "";
            return (
              <div key={colIdx} className={`mosaic-col ${parallaxClass}`}>
                {cards.map((card, cardIdx) => {
                  if (card.size === "cta") {
                    return (
                      <div
                        key={`cta-${cardIdx}`}
                        className="flex min-h-[268px] flex-col items-center justify-between rounded-[17px] border border-[var(--border-light)] bg-[var(--bg-page)] p-6 text-center shadow-sm"
                      >
                        <img
                          src="/media/logo/solar-do-forte-logo-escura.svg"
                          alt="Solar do Forte"
                          width={124}
                          height={69}
                          className="h-12 w-auto"
                        />
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                          Consulte datas disponíveis diretamente com a equipe do Solar do Forte.
                        </p>
                        <button
                          type="button"
                          onClick={() => setBookingOpen(true)}
                          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--indigo-noturno)] px-5 py-2.5 text-sm font-medium text-[var(--marfim)] transition hover:bg-[var(--indigo-elevado)]"
                        >
                          <span>Consultar datas</span>
                          <ArrowUpRightIcon size={16} />
                        </button>
                      </div>
                    );
                  }

                  const hClass = card.size === "lg" ? "h-[360px] lg:h-[410px]" : "h-[268px]";

                  return (
                    <Link
                      key={card.title}
                      href="/galeria"
                      className={`group relative ${hClass} overflow-hidden rounded-[17px] bg-[var(--bg-dark)]`}
                    >
                      <div className="h-full w-full transition-transform duration-[800ms] ease-out group-hover:scale-[1.1]">
                        <MediaSlot
                          src={card.src}
                          srcSet={card.srcSet}
                          sizes="(max-width: 768px) 50vw, (max-width: 1240px) 33vw, 22vw"
                          alt={card.alt}
                          placeholderLabel={card.label}
                          tone={card.tone}
                          focalPoint={card.focalPoint}
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/78 to-transparent"
                      />
                      <span className="absolute top-3.5 right-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--btn-circulo-borda-escuro)] bg-[var(--btn-circulo-escuro)] text-[var(--marfim)] backdrop-blur-sm transition duration-400 group-hover:translate-x-[3px] group-hover:-translate-y-[4px] hover:border-[var(--dourado-areia)]">
                        <ArrowUpRightIcon size={18} />
                      </span>
                      <div className="absolute bottom-4 left-4 z-10 text-left text-[var(--text-inverse)]">
                        <span className="block text-sm font-medium text-[var(--text-inverse-muted)]">
                          {card.tag}
                        </span>
                        <span className="font-display text-2xl font-medium tracking-tight">
                          {card.title}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        sourceSection="mosaic"
      />
    </section>
  );
}
