"use client";

import React, { useEffect, useRef, useState } from "react";
import { MEDIA_SLOTS } from "../../config/media.config";
import { LeafIcon, WavesIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";

const MARQUEE_PHRASES = [
  "Sol e descanso",
  "Cozinha completa",
  "Piscina com hidro",
  "Jardim e terraço",
  "Café na cobertura",
  "Atendimento direto",
];

export function ShowcaseMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const media = MEDIA_SLOTS["showcase-video"];
  const [activeSrc, setActiveSrc] = useState(media.src);

  // Seleciona MP4 leve no mobile (<= 792px) e Full HD no desktop antes de reproduzir
  useEffect(() => {
    if (!media.mobileSrc) return;
    const mq = window.matchMedia("(max-width: 792px)");
    const syncSrc = () => {
      setActiveSrc(mq.matches && media.mobileSrc ? media.mobileSrc : media.src);
    };
    syncSrc();
    mq.addEventListener("change", syncSrc);
    return () => mq.removeEventListener("change", syncSrc);
  }, [media.src, media.mobileSrc]);

  // Controle de reproducao do video somente quando proximo da viewport e sem reduced-motion
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video || !activeSrc) return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const syncPlayback = () => {
      if (motionMq.matches) {
        video.pause();
        return;
      }
      if (inView) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inView = Boolean(entry?.isIntersecting);
        syncPlayback();
      },
      { rootMargin: "250px 0px", threshold: 0.05 }
    );

    observer.observe(wrapper);
    motionMq.addEventListener("change", syncPlayback);

    return () => {
      observer.disconnect();
      motionMq.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [activeSrc]);

  // Paridade com referencia: pop-in de entrada + pin/scrub real (width/height/radius) em desktop e mobile
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const frame = frameRef.current;
    const badgesWrap = badgesRef.current;
    if (!wrapper || !frame || !badgesWrap) return;

    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqMobileBp = window.matchMedia("(max-width: 792px)");

    let destroyed = false;
    let mounted = false;
    let resizeTimer: number | undefined;
    let stModule: typeof import("gsap/ScrollTrigger").ScrollTrigger | null = null;
    let ctx: { revert: () => void } | null = null;
    let gsapRef: typeof import("gsap").default | null = null;

    const clearInlineStyles = () => {
      const badges = badgesWrap.querySelectorAll(".showcase-badge");
      if (gsapRef) {
        gsapRef.set([frame, ...badges], { clearProps: "all" });
      }
    };

    const buildTimeline = () => {
      if (!gsapRef || !wrapper || !frame || !badgesWrap) return;
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      clearInlineStyles();

      if (mqReduced.matches) return;

      const gsap = gsapRef;
      const badges = badgesWrap.querySelectorAll(".showcase-badge");

      ctx = gsap.context(() => {
        gsap.fromTo(
          badges,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapper,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );

        gsap.fromTo(
          frame,
          { scale: 0.72, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapper,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );

        gsap
          .timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: "top+=100% top",
              pin: wrapper,
              pinSpacing: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
            defaults: { ease: "power2.inOut" },
          })
          .to(frame, {
            width: "100%",
            height: "100%",
            borderRadius: 0,
          });
      }, wrapper);

      stModule?.refresh();
    };

    const loadMotion = async () => {
      if (destroyed || mqReduced.matches) return;
      if (mounted) {
        buildTimeline();
        return;
      }
      mounted = true;

      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (destroyed || mqReduced.matches) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      gsapRef = gsap;
      stModule = ScrollTrigger;
      buildTimeline();
    };

    const triggerOnce = () => {
      window.removeEventListener("scroll", triggerOnce);
      window.removeEventListener("touchstart", triggerOnce);
      intersectFallback.disconnect();
      void loadMotion();
    };

    const intersectFallback = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          triggerOnce();
        }
      },
      { rootMargin: "150px 0px", threshold: 0.01 }
    );

    if (!mqReduced.matches) {
      if (mqDesktop.matches || window.scrollY > 0) {
        void loadMotion();
      } else {
        // Adia o download de GSAP no mobile ate o primeiro scroll para proteger LCP inicial
        window.addEventListener("scroll", triggerOnce, { once: true, passive: true });
        window.addEventListener("touchstart", triggerOnce, { once: true, passive: true });
        intersectFallback.observe(wrapper);
      }
    }

    const onMediaChange = () => {
      if (mqReduced.matches) {
        if (ctx) {
          ctx.revert();
          ctx = null;
        }
        clearInlineStyles();
        return;
      }
      if (mounted) {
        buildTimeline();
      } else {
        void loadMotion();
      }
    };

    const onResize = () => {
      if (!stModule || mqReduced.matches) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        stModule?.refresh();
      }, 150);
    };

    mqMobileBp.addEventListener("change", onMediaChange);
    mqReduced.addEventListener("change", onMediaChange);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      destroyed = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("scroll", triggerOnce);
      window.removeEventListener("touchstart", triggerOnce);
      intersectFallback.disconnect();
      mqMobileBp.removeEventListener("change", onMediaChange);
      mqReduced.removeEventListener("change", onMediaChange);
      window.removeEventListener("resize", onResize);
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      clearInlineStyles();
    };
  }, []);

  return (
    <section
      id="showcase"
      aria-label="Solar do Forte na Praia da Lagoinha"
      className="relative bg-[var(--bg-surface)]"
    >
      <div
        ref={wrapperRef}
        className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[var(--bg-surface)] md:h-[100svh] md:min-h-[680px] lg:h-[100lvh]"
      >
        <div className="relative h-full w-full">
          <div
            ref={badgesRef}
            className="pointer-events-none absolute top-[10%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-3"
          >
            <span className="showcase-badge flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[var(--verde-mar-profundo)] text-[var(--dourado-areia)] shadow-md">
              <LeafIcon size={20} />
            </span>
            <span className="showcase-badge flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[var(--verde-mar-profundo)] text-[var(--dourado-areia)] shadow-md">
              <WavesIcon size={20} />
            </span>
          </div>

          <div
            ref={frameRef}
            data-showcase-frame="true"
            className="absolute top-1/2 left-1/2 z-10 h-[60%] w-[80%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[30px] bg-[var(--bg-dark)] md:h-[35%] md:w-[40%] motion-reduce:h-full motion-reduce:w-full motion-reduce:rounded-none"
          >
            {media.src ? (
              <>
                {media.poster && (
                  <img
                    src={media.poster}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    style={{ objectPosition: media.focalPoint }}
                    className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
                  />
                )}
                <video
                  ref={videoRef}
                  src={activeSrc}
                  muted
                  loop
                  playsInline
                  preload="none"
                  style={{ objectPosition: media.focalPoint }}
                  aria-label={media.alt}
                  className="relative z-[1] h-full w-full object-cover"
                />
                {/* Véu leve para preservar a imagem; sombra difusa local sob o letreiro */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[2]"
                  style={{
                    background:
                      "radial-gradient(78% 27% at 50% 45%, rgba(0, 0, 0, 0.22) 0%, rgba(0, 0, 0, 0.10) 56%, transparent 100%), linear-gradient(180deg, rgba(0, 0, 0, 0.07) 0%, transparent 24%, transparent 72%, rgba(0, 0, 0, 0.12) 100%)",
                  }}
                />
              </>
            ) : (
              <MediaSlot
                alt={media.alt}
                placeholderLabel={media.placeholderLabel}
                tone={media.tone}
                labelPosition="bottom-right"
              />
            )}

            {/* Marquee continuo flutuando diretamente sobre o video (~150px/s) */}
            <div className="pointer-events-none absolute inset-x-0 top-[45%] z-10 -translate-y-1/2 overflow-hidden">
              <div
                className="marquee-track items-center"
                style={{ ["--marquee-duration" as string]: "16s" }}
              >
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
                    {MARQUEE_PHRASES.map((phrase, idx) => (
                      <span
                        key={`${dup}-${idx}`}
                        className="inline-flex items-center font-display text-[36px] font-bold tracking-[-0.02em] whitespace-nowrap text-[var(--solar-color-text-inverse)] drop-shadow-[0_2px_14px_var(--solar-color-bg-overlay)] md:text-[56px]"
                      >
                        <span className="mx-4">{phrase}</span>
                        <span
                          aria-hidden="true"
                          className="mx-5 inline-block h-[14px] w-[14px] rounded-full bg-[var(--dourado-areia)] shadow-sm md:h-[18px] md:w-[18px]"
                        />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
