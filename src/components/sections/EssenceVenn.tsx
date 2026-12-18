"use client";

import React, { useRef, useState } from "react";
import { RESORT_FACTS } from "../../config/facts.config";
import { useDesktopGsap } from "../../lib/useDesktopGsap";
import { ArrowUpRightIcon } from "../ui/Icons";
import { BookingModal } from "../ui/BookingModal";

export function EssenceVenn() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const c1Ref = useRef<HTMLDivElement>(null);
  const c2Ref = useRef<HTMLDivElement>(null);
  const c3Ref = useRef<HTMLDivElement>(null);
  const centerLabelRef = useRef<HTMLDivElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useDesktopGsap(1024, (gsap) => {
    const wrapper = wrapperRef.current;
    const c1 = c1Ref.current;
    const c2 = c2Ref.current;
    const c3 = c3Ref.current;
    const center = centerLabelRef.current;
    if (!wrapper || !c1 || !c2 || !c3 || !center) return;

    const ctx = gsap.context(() => {
      gsap.set([c1, c2, c3], { x: 0, y: 0 });
      gsap.set(c1, { x: -340 });
      gsap.set(c3, { x: 340 });
      gsap.set(center, { opacity: 0, scale: 0.9 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "+=160%",
          pin: wrapper,
          pinSpacing: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(c1, { x: -160, y: 70, duration: 1.3 }, 0)
        .to(c2, { y: -110, duration: 1.3 }, 0)
        .to(c3, { x: 160, y: 70, duration: 1.3 }, 0)
        .to(".venn-circle-label", { opacity: 0, duration: 0.6 }, 0.8)
        .to(c1, { x: 0, y: 0, duration: 1.3 }, 1.2)
        .to(c2, { x: 0, y: 0, duration: 1.3 }, 1.2)
        .to(c3, { x: 0, y: 0, duration: 1.3 }, 1.2)
        .to(center, { opacity: 1, scale: 1, duration: 0.9 }, 1.6);
    }, wrapper);

    return () => ctx.revert();
  });

  return (
    <section
      id="essencia"
      data-surface="dark"
      aria-label="Essência do Itamambuca Eco Resort"
      className="rounded-b-[24px] bg-[var(--bg-dark)] text-[var(--text-inverse)] lg:rounded-b-[30px]"
    >
      <div
        ref={wrapperRef}
        className="mx-auto flex min-h-[700px] max-w-[1400px] flex-col items-center justify-center px-4 py-16 lg:min-h-[100vh] lg:py-20"
      >
        <h2 className="text-center font-display text-[30px] leading-[1.15] font-medium tracking-[-0.025em] sm:text-[42px]">
          Três paisagens no mesmo endereço
        </h2>

        <div className="relative mt-10 flex w-full flex-col items-center justify-center gap-4 lg:mt-6 lg:h-[560px] lg:flex-row">
          <div
            ref={c1Ref}
            className="flex h-[260px] w-[260px] items-center justify-center rounded-full border-2 border-[var(--border-dark)] p-6 text-center sm:h-[320px] sm:w-[320px] lg:absolute lg:h-[536px] lg:w-[536px]"
          >
            <span className="venn-circle-label max-w-[220px] text-base font-medium text-[var(--text-inverse-muted)]">
              <strong className="block font-display text-lg text-[var(--text-inverse)]">
                Mata Atlântica
              </strong>
              {RESORT_FACTS.areaReservaFormatada} preservados
            </span>
          </div>

          <div
            ref={c2Ref}
            className="flex h-[260px] w-[260px] items-center justify-center rounded-full border-2 border-[var(--accent-on-dark)] p-6 text-center sm:h-[320px] sm:w-[320px] lg:absolute lg:h-[536px] lg:w-[536px]"
          >
            <span className="venn-circle-label max-w-[220px] text-base font-medium text-[var(--text-inverse-muted)]">
              <strong className="block font-display text-lg text-[var(--text-inverse)]">
                Rio Itamambuca
              </strong>
              Centro Náutico e águas calmas
            </span>
          </div>

          <div
            ref={c3Ref}
            className="flex h-[260px] w-[260px] items-center justify-center rounded-full border-2 border-[var(--border-dark)] p-6 text-center sm:h-[320px] sm:w-[320px] lg:absolute lg:h-[536px] lg:w-[536px]"
          >
            <span className="venn-circle-label max-w-[220px] text-base font-medium text-[var(--text-inverse-muted)]">
              <strong className="block font-display text-lg text-[var(--text-inverse)]">
                Mar de Itamambuca
              </strong>
              Passagem direta à areia
            </span>
          </div>

          <div
            ref={centerLabelRef}
            className="relative z-10 mt-2 flex flex-col items-center text-center lg:mt-0"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-on-dark)]">
              {RESORT_FACTS.categoriaGoogle}
            </p>
            <p className="mt-1 font-display text-2xl font-medium sm:text-3xl">
              {RESORT_FACTS.nome}
            </p>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--bg-page)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--accent-on-dark)]"
            >
              <span>Consultar disponibilidade</span>
              <ArrowUpRightIcon size={17} />
            </button>
          </div>
        </div>
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        sourceSection="venn"
      />
    </section>
  );
}
