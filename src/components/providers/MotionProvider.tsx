"use client";

import React, { useEffect } from "react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");

    if (mqReduced.matches || !mqDesktop.matches) {
      return;
    }

    let destroyed = false;
    let lenisInstance: { destroy: () => void } | null = null;
    let tickFn: ((t: number) => void) | null = null;
    let gsapRef: { ticker: { remove: (fn: (t: number) => void) => void } } | null = null;

    const timer = window.setTimeout(async () => {
      if (destroyed) return;
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (destroyed) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      tickFn = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tickFn);
      gsap.ticker.lagSmoothing(0);
      gsapRef = gsap;
      lenisInstance = lenis;
    }, 300);

    return () => {
      destroyed = true;
      window.clearTimeout(timer);
      if (tickFn && gsapRef) gsapRef.ticker.remove(tickFn);
      if (lenisInstance) lenisInstance.destroy();
    };
  }, []);

  return <>{children}</>;
}
