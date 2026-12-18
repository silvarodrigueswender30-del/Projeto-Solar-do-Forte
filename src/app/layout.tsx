import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { RESORT_FACTS } from "../config/facts.config";
import { MotionProvider } from "../components/providers/MotionProvider";
import { ReviewBanner } from "../components/ui/ReviewBanner";
import { FloatingWhatsApp } from "../components/ui/FloatingWhatsApp";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.solardoforte.com.br";

export const viewport: Viewport = {
  themeColor: "#183F3E",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Solar do Forte | Apart-hotel na Lagoinha, Ubatuba",
    template: "%s | Solar do Forte",
  },
  description:
    "Flats de 20 m² com cozinha equipada, café da manhã na cobertura e piscina com hidro na Praia da Lagoinha, Ubatuba. Fale direto com o Solar do Forte.",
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
    title: "Solar do Forte | Apart-hotel na Lagoinha, Ubatuba",
    description:
      "Flats de 20 m² com cozinha equipada, café da manhã na cobertura e piscina com hidro na Praia da Lagoinha, Ubatuba.",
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
    title: "Solar do Forte | Ubatuba - SP",
    description:
      "Flats de 20 m² com cozinha equipada, café da manhã na cobertura e piscina com hidro na Praia da Lagoinha.",
    images: ["/video/hero/poster.webp"],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var q=new URLSearchParams(location.search);var p=q.get('tema');var t=(p==='1'||p==='2'||p==='3')?p:(sessionStorage.getItem('ita_tema_v2')||'2');if(p==='1'||p==='2'||p==='3')sessionStorage.setItem('ita_tema_v2',t);document.documentElement.setAttribute('data-theme',t);if(q.get('revisao')==='1')document.documentElement.setAttribute('data-revisao','1');}catch(e){}})();`;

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
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] antialiased">
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>
        <ReviewBanner />
        <MotionProvider>{children}</MotionProvider>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
