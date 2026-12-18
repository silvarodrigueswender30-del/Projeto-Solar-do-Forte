export const BOOKING_CONFIG = {
  omnibeesBaseUrl:
    process.env.NEXT_PUBLIC_OMNIBEES_URL || "https://book.omnibees.com/hotelresults",
  chainId: process.env.NEXT_PUBLIC_OMNIBEES_CHAIN_ID || "7728",
  hotelId: process.env.NEXT_PUBLIC_OMNIBEES_HOTEL_ID || "13286",
  lang: "pt-BR",
  currencyId: "16",
  roomsCount: "1",
  utmSource: process.env.NEXT_PUBLIC_UTM_SOURCE || "site-oficial",
  utmMedium: process.env.NEXT_PUBLIC_UTM_MEDIUM || "reserva-direta",
  utmCampaign: process.env.NEXT_PUBLIC_UTM_CAMPAIGN || "solar-do-forte-2026",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511996735595",
} as const;

/** Converte YYYY-MM-DD (input date) para DDMMYYYY exigido pelo motor Omnibees. */
export function formatOmnibeesDate(dateStr: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!m) return dateStr;
  return `${m[3]}${m[2]}${m[1]}`;
}

export function buildOmnibeesUrl(params?: {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  roomSlug?: string;
  sourceSection?: string;
}): string {
  const url = new URL(BOOKING_CONFIG.omnibeesBaseUrl);
  url.searchParams.set("c", BOOKING_CONFIG.chainId);
  if (BOOKING_CONFIG.hotelId) {
    url.searchParams.set("q", BOOKING_CONFIG.hotelId);
  }
  url.searchParams.set("hotel_folder", "");
  url.searchParams.set("NRooms", BOOKING_CONFIG.roomsCount);
  url.searchParams.set("lang", BOOKING_CONFIG.lang);
  url.searchParams.set("currencyId", BOOKING_CONFIG.currencyId);
  if (params?.checkIn) url.searchParams.set("CheckIn", formatOmnibeesDate(params.checkIn));
  if (params?.checkOut) url.searchParams.set("CheckOut", formatOmnibeesDate(params.checkOut));
  if (params?.adults) url.searchParams.set("ad", String(params.adults));
  if (params?.children !== undefined) url.searchParams.set("ch", String(params.children));
  url.searchParams.set("utm_source", BOOKING_CONFIG.utmSource);
  url.searchParams.set("utm_medium", BOOKING_CONFIG.utmMedium);
  url.searchParams.set("utm_campaign", BOOKING_CONFIG.utmCampaign);
  const content = params?.roomSlug || params?.sourceSection;
  if (content) url.searchParams.set("utm_content", content);
  return url.toString();
}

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
  eventName: "omnibees_booking_click" | "whatsapp_click" | "orcamento_click",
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
