"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ACCOMMODATIONS_DATA, RESORT_FACTS, SECONDARY_LODGING } from "../../config/facts.config";
import { MEDIA_SLOTS } from "../../config/media.config";
import { ArrowUpRightIcon, MapPinIcon } from "../ui/Icons";
import { MediaSlot } from "../ui/MediaSlot";
import { BookingModal } from "../ui/BookingModal";
import { RichTitle } from "../ui/RichTitle";

type FilterTab = "todas" | "hotel" | "experiencias";

export function AccommodationsPortfolio() {
  const [filter, setFilter] = useState<FilterTab>("todas");
  const [bookingOpen, setBookingOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const gsapRef = useRef<typeof import("gsap").default | null>(null);
  const stRef = useRef<typeof import("gsap/ScrollTrigger").ScrollTrigger | null>(null);
  const hasInteractedFilter = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    if (!root || !inner) return;

    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let destroyed = false;
    let mounted = false;
    let resizeTimer: number | undefined;
    let ctx: { revert: () => void } | null = null;

    const clearInline = () => {
      const gsap = gsapRef.current;
      if (!gsap || !root) return;
      const targets = [
        inner,
        ...root.querySelectorAll(".portfolio-title-line"),
        ...root.querySelectorAll(".portfolio-card-item"),
      ];
      gsap.set(targets, { clearProps: "all" });
    };

    const buildTimelines = () => {
      const gsap = gsapRef.current;
      if (!gsap || !root || !inner) return;
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      clearInline();
      if (mqReduced.matches) return;

      ctx = gsap.context(() => {
        const titleMask = root.querySelector(".portfolio-title-mask");
        const titleLine = root.querySelector(".portfolio-title-line");
        if (titleMask && titleLine) {
          gsap.fromTo(
            titleLine,
            { yPercent: 100, rotate: 5, transformOrigin: "left bottom" },
            {
              yPercent: 0,
              rotate: 0,
              duration: 1,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: titleMask,
                start: "100px bottom",
                toggleActions: "play none none none",
              },
            }
          );
        }

        const cards = root.querySelectorAll<HTMLElement>(".portfolio-card-item");
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, scale: 0.9 },
            {
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: card,
                start: "100px bottom",
                toggleActions: "play none none none",
              },
            }
          );
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: "bottom bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(inner, {
            scale: 0.9,
            borderRadius: 30,
            ease: "none",
          });
      }, root);

      stRef.current?.refresh();
    };

    const loadMotion = async () => {
      if (destroyed || mqReduced.matches) return;
      if (mounted) {
        buildTimelines();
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
      gsapRef.current = gsap;
      stRef.current = ScrollTrigger;
      buildTimelines();
    };

    const triggerOnce = () => {
      window.removeEventListener("scroll", triggerOnce);
      window.removeEventListener("touchstart", triggerOnce);
      intersectFallback.disconnect();
      void loadMotion();
    };

    const intersectFallback = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) triggerOnce();
      },
      { rootMargin: "150px 0px", threshold: 0.01 }
    );

    if (!mqReduced.matches) {
      if (mqDesktop.matches || window.scrollY > 0) {
        void loadMotion();
      } else {
        window.addEventListener("scroll", triggerOnce, { once: true, passive: true });
        window.addEventListener("touchstart", triggerOnce, { once: true, passive: true });
        intersectFallback.observe(root);
      }
    }

    const onReducedChange = () => {
      if (mqReduced.matches) {
        if (ctx) {
          ctx.revert();
          ctx = null;
        }
        clearInline();
      } else {
        void loadMotion();
      }
    };

    const onResize = () => {
      if (!stRef.current || mqReduced.matches) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        stRef.current?.refresh();
      }, 150);
    };

    mqReduced.addEventListener("change", onReducedChange);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      destroyed = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("scroll", triggerOnce);
      window.removeEventListener("touchstart", triggerOnce);
      intersectFallback.disconnect();
      mqReduced.removeEventListener("change", onReducedChange);
      window.removeEventListener("resize", onResize);
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      clearInline();
    };
  }, []);

  useEffect(() => {
    if (!hasInteractedFilter.current) return;
    const root = rootRef.current;
    const gsap = gsapRef.current;
    if (!root || !gsap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = root.querySelectorAll<HTMLElement>(".portfolio-card-item");
    gsap.fromTo(
      cards,
      { opacity: 0, scale: 0.96 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
    stRef.current?.refresh();
  }, [filter]);

  const visibleCards = ACCOMMODATIONS_DATA.filter((item) =>
    filter === "todas" ? true : item.categoria === filter
  );

  return (
    <section ref={rootRef} id="acomodacoes" className="relative bg-[var(--bg-page)]">
      <div
        ref={innerRef}
        data-surface="dark"
        className="relative bg-[var(--bg-dark)] px-4 py-16 text-[var(--text-inverse)] sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="portfolio-heading flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
                Flats, piscina e lazer
              </p>
              <div className="portfolio-title-mask overflow-hidden pb-1">
                <h2 className="mt-2 font-display text-[34px] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[46px] lg:text-[52px]">
                  <span className="portfolio-title-line inline-block">
                    <RichTitle text="Flats, piscina e jardim para *descansar*" />
                  </span>
                </h2>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar acomodações e espaços"
              className="flex flex-wrap gap-2"
            >
              {[
                { id: "todas" as const, label: "Todos os espaços" },
                { id: "hotel" as const, label: "Hotel e Bangalôs" },
                { id: "experiencias" as const, label: "SPA e Gastronomia" },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      hasInteractedFilter.current = true;
                      setFilter(tab.id);
                    }}
                    className={`min-h-11 rounded-full px-5 py-2 text-sm font-medium transition-all duration-500 ${
                      active
                        ? "bg-[var(--bg-page)] text-[var(--text-primary)]"
                        : "border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] text-[var(--text-inverse-muted)] hover:text-[var(--text-inverse)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid 2 Colunas */}
          <div className="portfolio-grid-wrap mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-x-5 lg:gap-y-10">
            {visibleCards.map((item) => {
              const media = MEDIA_SLOTS[item.mediaId];
              return (
                <article
                  key={item.id}
                  className="portfolio-card-item group relative h-[370px] overflow-hidden rounded-[16px] bg-[var(--bg-dark-elevated)] sm:h-[520px] lg:h-[711px] lg:rounded-[30px]"
                >
                  <div className="h-full w-full [transition:transform_0.8s_ease] group-hover:scale-[1.2]">
                    <MediaSlot
                      src={media.src}
                      srcSet={media.srcSet}
                      sizes="(max-width: 767px) 100vw, 50vw"
                      alt={media.alt}
                      placeholderLabel={media.placeholderLabel}
                      tone={media.tone}
                      focalPoint={media.focalPoint}
                      labelPosition="top-left"
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/82 via-black/45 to-transparent"
                  />

                  <Link
                    href={item.href}
                    aria-label={`Ver página de ${item.titulo}, fotos em alta resolução e agendamento`}
                    className="absolute inset-0 z-[5] rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white lg:rounded-[30px]"
                  />

                  <button
                    type="button"
                    onClick={() => setBookingOpen(true)}
                    aria-label={`Consulta rápida de disponibilidade para ${item.titulo}`}
                    className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--btn-circulo-borda-escuro)] bg-[var(--btn-circulo-escuro)] text-[var(--marfim)] backdrop-blur-sm transition duration-400 group-hover:translate-x-[3px] group-hover:-translate-y-[4px] hover:border-[var(--dourado-areia)] sm:top-6 sm:right-6"
                  >
                    <ArrowUpRightIcon size={20} />
                  </button>

                  <div className="pointer-events-none absolute inset-x-5 bottom-5 z-10 sm:inset-x-7 sm:bottom-7">
                    <div className="mb-3 flex flex-wrap gap-2">
                      {item.destaques.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            backgroundColor: "var(--chip-sobre-escuro)",
                            borderColor: "var(--chip-borda-escuro)",
                          }}
                          className="rounded-full border px-3 py-1 text-sm font-medium text-[var(--marfim)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-[var(--text-inverse)] sm:text-[28px]">
                      {item.titulo} · {item.metragem}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-base leading-relaxed text-[var(--text-inverse-muted)]">
                      {item.resumo}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--marfim)] underline decoration-[var(--dourado-areia)] underline-offset-4">
                      <span>Ver fotos e agendar</span>
                      <ArrowUpRightIcon size={15} className="text-[var(--dourado-areia)]" />
                    </span>
                  </div>
                </article>
              );
            })}

            {/* Card 6: Mapa Estilizado de Itamambuca */}
            <article className="portfolio-card-item group relative flex h-[370px] flex-col justify-between overflow-hidden rounded-[16px] bg-[var(--bg-surface)] p-6 text-[var(--text-primary)] sm:h-[520px] lg:h-[711px] lg:rounded-[30px] lg:p-8">
              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--bg-page)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] shadow-sm">
                  <MapPinIcon size={17} className="text-[var(--accent)]" />
                  <span>Ver no mapa · Praia de Itamambuca</span>
                </span>
                <a
                  href={RESORT_FACTS.redesSociais.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir localização exata no Google Maps"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bg-dark)] text-[var(--text-inverse)] transition-transform duration-400 group-hover:translate-x-[3px] group-hover:-translate-y-[4px]"
                >
                  <ArrowUpRightIcon size={20} />
                </a>
              </div>

              {/* Mapa vetorial tematico por CSS vars */}
              <div className="relative my-4 flex-1 overflow-hidden rounded-[20px] border border-[var(--border-light)] bg-[var(--bg-page)]">
                <svg
                  viewBox="0 0 600 420"
                  className="h-full w-full"
                  role="img"
                  aria-label="Mapa esquemático do encontro do Rio Itamambuca com a Praia de Itamambuca e o resort"
                >
                  <rect width="600" height="420" style={{ fill: "var(--map-bg)" }} />
                  <path
                    d="M0 0 H420 C360 120 340 240 250 320 L0 360 Z"
                    style={{ fill: "var(--map-land)" }}
                  />
                  <path
                    d="M420 0 H600 V420 H220 C320 310 380 180 420 0 Z"
                    style={{ fill: "var(--map-sea)" }}
                  />
                  <path
                    d="M0 190 C130 180 210 250 345 235"
                    fill="none"
                    style={{ stroke: "var(--map-river)" }}
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M35 0 L105 420"
                    fill="none"
                    style={{ stroke: "var(--text-primary)" }}
                    strokeOpacity="0.22"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                  />
                  {[
                    { x: 245, y: 185, label: "Hotel e Piscinas" },
                    { x: 185, y: 225, label: "Centro Náutico (Rio)" },
                    { x: 350, y: 270, label: "Deck Maria Mulata" },
                  ].map((pin) => (
                    <g key={pin.label} transform={`translate(${pin.x}, ${pin.y})`}>
                      <circle
                        r="8"
                        style={{ fill: "var(--map-pin)", stroke: "var(--bg-page)" }}
                        strokeWidth="3"
                      />
                      <rect
                        x="14"
                        y="-14"
                        width="156"
                        height="24"
                        rx="12"
                        style={{ fill: "var(--bg-dark)" }}
                      />
                      <text
                        x="22"
                        y="2"
                        style={{ fill: "var(--text-inverse)" }}
                        fontSize="12"
                        fontFamily="sans-serif"
                      >
                        {pin.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {RESORT_FACTS.enderecoCompleto}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {RESORT_FACTS.rodoviaReferencia}
                  </p>
                </div>
                <Link
                  href="/localizacao"
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--borda-secundario-claro)] px-4 py-2 text-sm font-medium text-[var(--indigo-noturno)] transition hover:bg-[var(--marfim)]"
                >
                  Como chegar
                </Link>
              </div>
            </article>
          </div>

          {/* Nota secundaria discreta: Hostel & Camping */}
          <div className="mt-10 rounded-[20px] border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
                  Outras modalidades no complexo
                </p>
                <p className="mt-1.5 text-base leading-relaxed text-[var(--text-inverse-muted)]">
                  <strong className="text-[var(--text-inverse)]">{SECONDARY_LODGING[0].titulo}:</strong>{" "}
                  {SECONDARY_LODGING[0].subtitulo} — {SECONDARY_LODGING[0].descricao}{" "}
                  <strong className="text-[var(--text-inverse)]">{SECONDARY_LODGING[1].titulo}:</strong>{" "}
                  {SECONDARY_LODGING[1].descricao}
                </p>
              </div>
              <Link
                href="/acomodacoes#outras-opcoes"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[var(--border-dark)] px-5 py-2.5 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-page)] hover:text-[var(--text-primary)]"
              >
                <span>Ver Hostel e Camping</span>
                <ArrowUpRightIcon size={16} />
              </Link>
            </div>
          </div>

          {/* Rodape da secao com botao secundario neutro e redes sociais */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 sm:flex-row">
            <Link
              href="/acomodacoes"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--borda-secundario-escuro)] bg-transparent px-7 py-3 text-base font-medium text-[var(--marfim)] transition hover:border-[var(--dourado-areia)]"
            >
              <span>Ver detalhes dos flats</span>
              <ArrowUpRightIcon size={18} />
            </Link>

            <div className="flex items-center gap-4">
              <p className="text-right text-sm leading-snug text-[var(--text-inverse-muted)]">
                Praia de Itamambuca
                <br />
                <strong className="text-[var(--text-inverse)]">
                  {RESORT_FACTS.instagramHandle}
                </strong>
              </p>
              <div className="flex items-center gap-2">
                {[
                  { label: "Instagram", href: RESORT_FACTS.redesSociais.instagram, short: "IG" },
                  { label: "YouTube", href: RESORT_FACTS.redesSociais.youtube, short: "YT" },
                  { label: "TikTok", href: RESORT_FACTS.redesSociais.tiktok, short: "TT" },
                ].map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${soc.label} oficial do Itamambuca Eco Resort`}
                    className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--btn-circulo-borda-escuro)] bg-[var(--btn-circulo-escuro)] text-sm font-semibold text-[var(--marfim)] transition hover:border-[var(--dourado-areia)]"
                  >
                    <span aria-hidden="true">{soc.short}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        sourceSection="portfolio"
      />
    </section>
  );
}
