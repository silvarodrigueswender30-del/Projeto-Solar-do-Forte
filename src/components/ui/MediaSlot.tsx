import React from "react";

interface MediaSlotProps {
  src?: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  placeholderLabel: string;
  tone?: "1" | "2" | "3";
  focalPoint?: string;
  className?: string;
  priority?: boolean;
  hideLabel?: boolean;
  labelPosition?: "center" | "bottom-right" | "top-right" | "top-left";
}

const TONE_BACKGROUNDS: Record<"1" | "2" | "3", string> = {
  "1": "var(--media-tone-1)",
  "2": "var(--media-tone-2)",
  "3": "var(--media-tone-3)",
};

export function MediaSlot({
  src,
  srcSet,
  sizes,
  alt,
  placeholderLabel,
  tone = "1",
  focalPoint = "50% 50%",
  className = "",
  priority = false,
  hideLabel = false,
  labelPosition = "center",
}: MediaSlotProps) {
  if (src) {
    return (
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={1600}
        height={900}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        style={{ objectPosition: focalPoint }}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      style={{ background: TONE_BACKGROUNDS[tone] }}
      className={`relative h-full w-full overflow-hidden text-[var(--text-inverse)] select-none ${className}`}
    >
      <div
        aria-hidden="true"
        style={{ background: "var(--media-orb)" }}
        className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full"
      />

      {!hideLabel && (
        <div
          className={`pointer-events-none absolute z-[1] flex ${
            labelPosition === "bottom-right"
              ? "right-5 bottom-5 max-w-[340px] justify-end"
              : labelPosition === "top-right"
              ? "top-5 right-5 max-w-[340px] justify-end"
              : labelPosition === "top-left"
              ? "top-5 right-20 left-5 justify-start"
              : "inset-x-4 top-1/2 -translate-y-1/2 justify-center"
          }`}
        >
          <span
            style={{
              backgroundColor: "var(--surface-overlay)",
              borderColor: "var(--border-dark)",
              color: "var(--text-inverse)",
            }}
            className="inline-flex max-w-[92%] items-center justify-center rounded-full border px-4 py-1.5 text-center text-sm font-medium tracking-wide"
          >
            {placeholderLabel}
          </span>
        </div>
      )}
    </div>
  );
}
