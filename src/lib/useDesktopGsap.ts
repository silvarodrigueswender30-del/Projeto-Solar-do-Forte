"use client";

import { useEffect, useRef } from "react";

type GsapLib = typeof import("gsap").default;
type ScrollTriggerLib = typeof import("gsap/ScrollTrigger").ScrollTrigger;

/**
 * Carrega GSAP + ScrollTrigger sob demanda apenas em desktop/tablet ativo e sem reduced-motion.
 * Reage a resize / troca de media query e garante cleanup completo em navegacao de rotas.
 */
export function useDesktopGsap(
  minWidth: number,
  setup: (gsap: GsapLib, ScrollTrigger: ScrollTriggerLib) => void | (() => void)
) {
  const setupRef = useRef(setup);
  setupRef.current = setup;

  useEffect(() => {
    const mqDesktop = window.matchMedia(`(min-width: ${minWidth}px)`);
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let cancelled = false;
    let cleanup: (() => void) | void;
    let stModule: ScrollTriggerLib | null = null;
    let resizeTimer: number | undefined;

    async function mountIfEligible() {
      if (typeof cleanup === "function") {
        cleanup();
        cleanup = undefined;
      }
      if (!mqDesktop.matches || mqReduced.matches) return;

      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !mqDesktop.matches || mqReduced.matches) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      stModule = ScrollTrigger;
      cleanup = setupRef.current(gsap, ScrollTrigger);
      ScrollTrigger.refresh();
    }

    const onMediaChange = () => {
      void mountIfEligible();
    };

    const onResize = () => {
      if (!stModule) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        stModule?.refresh();
      }, 150);
    };

    void mountIfEligible();
    mqDesktop.addEventListener("change", onMediaChange);
    mqReduced.addEventListener("change", onMediaChange);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(resizeTimer);
      mqDesktop.removeEventListener("change", onMediaChange);
      mqReduced.removeEventListener("change", onMediaChange);
      window.removeEventListener("resize", onResize);
      if (typeof cleanup === "function") {
        cleanup();
        cleanup = undefined;
      }
    };
  }, [minWidth]);
}
