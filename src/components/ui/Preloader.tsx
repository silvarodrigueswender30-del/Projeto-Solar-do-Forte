"use client";

import React from "react";

/**
 * Preloader editorial leve com a logo oficial monocromatica em CSS puro (zero TBT no boot).
 */
export function Preloader() {
  return (
    <div
      aria-hidden="true"
      className="preloader-banner pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <div className="flex items-center gap-3 rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark)] px-5 py-2.5 shadow-lg">
        <img
          src="/media/logo/solar-do-forte-logo-branca.svg"
          alt=""
          width={118}
          height={36}
          className="h-7 w-auto"
        />
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-on-dark)]" />
      </div>
    </div>
  );
}
