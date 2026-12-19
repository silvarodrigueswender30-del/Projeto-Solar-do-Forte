"use client";

import React, { useEffect, useRef, useState } from "react";

type HeroVideoMode = "poster" | "mobile" | "desktop";

export function HeroVideoBackground() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<HeroVideoMode>("poster");
  const [pageLoaded, setPageLoaded] = useState(false);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 768px)");

    const update = () => {
      setMode(!pageLoaded || mqReduced.matches ? "poster" : mqDesktop.matches ? "desktop" : "mobile");
    };
    const onLoad = () => setPageLoaded(true);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    update();
    mqReduced.addEventListener("change", update);
    mqDesktop.addEventListener("change", update);
    return () => {
      window.removeEventListener("load", onLoad);
      mqReduced.removeEventListener("change", update);
      mqDesktop.removeEventListener("change", update);
    };
  }, [pageLoaded]);

  // Pausa automaticamente o vídeo quando a Hero sai da tela (zero peso na GPU/CPU ao rolar)
  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap || mode === "poster") return;

    video.play().catch(() => {});

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(wrap);
    return () => observer.disconnect();
  }, [mode]);

  const videoSrc = mode === "mobile" ? "/video/hero/mobile-hq.mp4" : "/video/hero/desktop.mp4";
  const posterSrc = mode === "mobile" ? "/video/hero/poster-mobile-optimized.webp" : "/video/hero/poster.webp";

  return (
    <div className="solar-hero-bg" aria-hidden="true" ref={wrapRef}>
      {mode !== "poster" && (
        <video
          key={mode}
          ref={videoRef}
          className="solar-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          onLoadedData={() => {
            videoRef.current?.play().catch(() => {});
            window.dispatchEvent(new Event("solar:hero-ready"));
          }}
          aria-hidden="true"
        >
          {/* H.264 High bt709 Look C: decodificação 100% GPU (desktop 1920x1080 / mobile vertical 720x1280) */}
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
