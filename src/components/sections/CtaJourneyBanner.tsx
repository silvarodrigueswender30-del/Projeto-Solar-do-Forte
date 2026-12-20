"use client";

import React, { useRef, useState } from "react";
import { MEDIA_SLOTS } from "../../config/media.config";
import { RESORT_FACTS } from "../../config/facts.config";
import { buildWhatsAppUrl, trackConversionEvent } from "../../config/booking.config";
import { useDesktopGsap } from "../../lib/useDesktopGsap";
import { ArrowUpRightIcon, WhatsAppIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";
import { BookingModal } from "../ui/BookingModal";
import { RichTitle } from "../ui/RichTitle";

export function CtaJourneyBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const media = MEDIA_SLOTS["cta-banner"];

  useDesktopGsap(1024, (gsap) => {
    const sec = sectionRef.current;
    const box = boxRef.current;
    if (!sec || !box) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        box,
        { scale: 0.88 },
        {
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sec,
            start: "top 85%",
            end: "center center",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sec);
    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Convite para consultar disponibilidade"
      className="bg-[var(--bg-page)] px-4 py-12 text-[var(--text-inverse)] sm:px-6 lg:py-16"
    >
      <div
        ref={boxRef}
        className="relative mx-auto flex min-h-[460px] max-w-[1400px] items-end overflow-hidden rounded-[24px] bg-[var(--bg-dark)] sm:min-h-[580px] lg:min-h-[680px] lg:items-start lg:rounded-[30px]"
      >
        <div className="absolute inset-0">
          <MediaSlot
            src={media.src}
            srcSet={media.srcSet}
            sizes="100vw"
            alt={media.alt}
            placeholderLabel={media.placeholderLabel}
            tone={media.tone}
            focalPoint={media.focalPoint}
            labelPosition="top-right"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent lg:bg-gradient-to-r lg:from-black/75 lg:via-black/32 lg:to-transparent"
        />

        <div className="relative z-10 max-w-2xl p-6 sm:p-10 lg:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
            Reserva direta · Flats em Ubatuba
          </p>
          <h2 className="mt-2 font-display text-[32px] leading-[1.1] font-medium tracking-[-0.03em] text-[var(--text-inverse)] sm:text-[52px] lg:text-[64px]">
            <RichTitle text="Reserve seus dias de *descanso*." />
          </h2>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--ambar-solar)] px-6 py-3 text-sm font-semibold text-[var(--indigo-noturno)] shadow-[0_8px_24px_rgba(212,144,42,0.30)] transition hover:bg-[var(--dourado-areia)]"
            >
              <span>Falar no WhatsApp</span>
              <ArrowUpRightIcon size={17} />
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-wa-source="cta_banner"
              onClick={() => trackConversionEvent("whatsapp_click", "cta_banner")}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--borda-secundario-escuro)] bg-transparent px-6 py-3 text-sm font-medium text-[var(--marfim)] backdrop-blur-md transition hover:border-[var(--dourado-areia)]"
            >
              <WhatsAppIcon size={17} className="text-[var(--dourado-areia)]" />
              <span>Falar com a reserva · {RESORT_FACTS.telefoneExibicao}</span>
            </a>
          </div>
        </div>
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        sourceSection="cta_banner"
      />
    </section>
  );
}
