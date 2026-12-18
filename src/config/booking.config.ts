export const BOOKING_CONFIG = {
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511994752803",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message ||
    "Olá! Gostaria de consultar disponibilidade e valores no Solar do Forte.";
  return `https://wa.me/${BOOKING_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackConversionEvent(
  eventName: "whatsapp_click" | "orcamento_click",
  sourceSection: string,
  extra?: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    source_section: sourceSection,
    timestamp: new Date().toISOString(),
    ...extra,
  });
}
