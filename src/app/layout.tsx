import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { RESORT_FACTS } from "../config/facts.config";
import { MotionProvider } from "../components/providers/MotionProvider";
import { ReviewBanner } from "../components/ui/ReviewBanner";
import { CookieConsentBanner } from "../components/ui/CookieConsentBanner";
import { FloatingWhatsApp } from "../components/ui/FloatingWhatsApp";
import "./globals.css";

const plusJakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "400 700",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.solardoforte.com.br";

export const viewport: Viewport = {
  themeColor: "#183F3E",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Solar do Forte Flats | Apart-hotel na Lagoinha, Ubatuba",
    template: "%s | Solar do Forte",
  },
  description:
    "Flats de 20 m² com cozinha equipada e piscina com hidro na Praia da Lagoinha, Ubatuba. Fale direto com o Solar do Forte Flats.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg" }],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: RESORT_FACTS.nome,
    title: "Solar do Forte Flats | Apart-hotel na Lagoinha, Ubatuba",
    description:
      "Flats de 20 m² com cozinha equipada e piscina com hidro na Praia da Lagoinha, Ubatuba.",
    images: [
      {
        url: "/video/hero/poster.webp",
        width: 1920,
        height: 1080,
        alt: "Solar do Forte — Praia da Lagoinha, Ubatuba, SP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solar do Forte Flats | Ubatuba - SP",
    description: "Flats de 20 m² com cozinha equipada e piscina com hidro na Praia da Lagoinha.",
    images: ["/video/hero/poster.webp"],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var q=new URLSearchParams(location.search);var p=q.get('tema');var t=(p==='1'||p==='2'||p==='3')?p:(sessionStorage.getItem('solar_tema_v1')||'2');if(p==='1'||p==='2'||p==='3')sessionStorage.setItem('solar_tema_v1',t);document.documentElement.setAttribute('data-theme',t);if(q.get('revisao')==='1')document.documentElement.setAttribute('data-revisao','1');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-theme="2"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable}`}
    >
      <head>
        <link rel="preload" as="image" href="/video/hero/poster-mobile-optimized.webp" media="(max-width: 768px)" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] antialiased">
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>
        <ReviewBanner />
        <MotionProvider>{children}</MotionProvider>
        <CookieConsentBanner />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
