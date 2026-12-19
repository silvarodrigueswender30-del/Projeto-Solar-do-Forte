"use client";

import React, { useEffect, useState } from "react";

const PRELOADER_KEY = "solar-do-forte-preloader-seen";
const EXIT_MS = 520;
const VIDEO_WAIT_MS = 1800;

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PRELOADER_KEY)) {
        setVisible(false);
        return;
      }
      window.sessionStorage.setItem(PRELOADER_KEY, "1");
    } catch {
      // Continua com o preloader caso o armazenamento da sessão esteja bloqueado.
    }

    let disposed = false;
    let exitTimer: number | undefined;
    let videoTimer: number | undefined;
    let onHeroReady: (() => void) | undefined;
    let fontTimer: number | undefined;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const minimumTime = new Promise<void>((resolve) => window.setTimeout(resolve, 900));
    const fontsReady = Promise.race([
      document.fonts?.ready.then(() => undefined).catch(() => undefined) ?? Promise.resolve(),
      new Promise<void>((resolve) => {
        fontTimer = window.setTimeout(resolve, 700);
      }),
    ]);
    const heroReady = new Promise<void>((resolve) => {
      const finish = () => resolve();
      onHeroReady = finish;
      const video = document.querySelector<HTMLVideoElement>(".solar-hero-video");
      if (video && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        finish();
        return;
      }
      window.addEventListener("solar:hero-ready", finish, { once: true });
      videoTimer = window.setTimeout(finish, VIDEO_WAIT_MS);
    });

    void Promise.all([minimumTime, fontsReady, heroReady]).then(() => {
      if (disposed) return;
      setLeaving(true);
      exitTimer = window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = originalOverflow;
      }, EXIT_MS);
    });

    return () => {
      disposed = true;
      if (onHeroReady) window.removeEventListener("solar:hero-ready", onHeroReady);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (videoTimer) window.clearTimeout(videoTimer);
      if (fontTimer) window.clearTimeout(fontTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`preloader-screen${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-label="Carregando o Solar do Forte"
    >
      <div className="preloader-content">
        <img
          src="/media/logo/solar-do-forte-logo-branca-sol-laranja.svg"
          alt="Solar do Forte"
          width={250}
          height={141}
          fetchPriority="high"
          className="preloader-logo-primary"
        />
        <p className="preloader-caption">Ubatuba <span>·</span> Litoral Norte</p>
        <span className="preloader-progress" aria-hidden="true">
          <span />
        </span>
      </div>
    </div>
  );
}
