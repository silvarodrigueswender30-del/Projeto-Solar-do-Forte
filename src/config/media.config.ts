export interface MediaSlotConfig {
  id: string;
  section: string;
  kind: "image" | "video";
  src: string;
  mobileSrc?: string;
  srcSet?: string;
  sizes?: string;
  poster?: string;
  aspectRatio: string;
  alt: string;
  focalPoint: string;
  placeholderLabel: string;
  tone: "1" | "2" | "3";
}

const piscina = "/video/hero/poster.webp";

export const MEDIA_SLOTS: Record<string, MediaSlotConfig> = {
  "sec3-editorial": {
    id: "sec3-editorial",
    section: "Apresentação",
    kind: "image",
    src: "/media/solar-sec3-piscina-4x5.webp",
    aspectRatio: "4 / 5",
    alt: "Piscina com hidromassagem, jardim e prédio do Solar do Forte em Ubatuba.",
    focalPoint: "50% 50%",
    placeholderLabel: "Piscina e jardim",
    tone: "1",
  },
  "showcase-video": {
    id: "showcase-video",
    section: "Solar do Forte",
    kind: "video",
    src: "/media/showcase-desktop.mp4",
    mobileSrc: "/media/showcase-mobile-hq.mp4",
    poster: "/media/showcase-poster.webp",
    aspectRatio: "16 / 9",
    alt: "Vista aérea da piscina e do prédio do Solar do Forte.",
    focalPoint: "50% 50%",
    placeholderLabel: "Piscina e jardim",
    tone: "1",
  },
  "stats-arch": {
    id: "stats-arch",
    section: "Estrutura",
    kind: "image",
    src: piscina,
    aspectRatio: "3 / 4",
    alt: "Piscina e prédio do Solar do Forte na Praia da Lagoinha, Ubatuba.",
    focalPoint: "50% 50%",
    placeholderLabel: "Piscina do Solar do Forte",
    tone: "2",
  },
  flat: {
    id: "flat",
    section: "Flat",
    kind: "image",
    src: "",
    aspectRatio: "4 / 5",
    alt: "Flat com cama de casal e cama de solteiro.",
    focalPoint: "50% 50%",
    placeholderLabel: "Flat · 20 m²",
    tone: "2",
  },
  cozinha: {
    id: "cozinha",
    section: "Cozinha",
    kind: "image",
    src: "",
    aspectRatio: "4 / 5",
    alt: "Cozinha equipada de um flat.",
    focalPoint: "50% 50%",
    placeholderLabel: "Cozinha equipada",
    tone: "1",
  },
  piscina: {
    id: "piscina",
    section: "Piscina",
    kind: "image",
    src: "/media/solar-sec3-piscina-4x5.webp",
    aspectRatio: "4 / 5",
    alt: "Piscina ao ar livre com hidromassagem e jardim do Solar do Forte.",
    focalPoint: "50% 50%",
    placeholderLabel: "Piscina com hidro",
    tone: "1",
  },
  lazer: {
    id: "lazer",
    section: "Lazer",
    kind: "image",
    src: "",
    aspectRatio: "4 / 5",
    alt: "Área de convivência com churrasqueira e jogos.",
    focalPoint: "50% 50%",
    placeholderLabel: "Churrasqueira e jogos",
    tone: "3",
  },
  "pill-familias": {
    id: "pill-familias", section: "Cozinha", kind: "image", src: "", aspectRatio: "1 / 1",
    alt: "Cozinha equipada nos flats.", focalPoint: "50% 50%", placeholderLabel: "Cozinha equipada", tone: "1",
  },
  "pill-casais": {
    id: "pill-casais", section: "Piscina", kind: "image", src: "/media/solar-sec3-piscina-4x5.webp", aspectRatio: "1 / 1",
    alt: "Piscina e jardim do Solar do Forte.", focalPoint: "50% 50%", placeholderLabel: "Piscina e jardim", tone: "2",
  },
  "pill-casamentos": {
    id: "pill-casamentos", section: "Lazer", kind: "image", src: "", aspectRatio: "1 / 1",
    alt: "Área de convivência com jogos.", focalPoint: "50% 50%", placeholderLabel: "Lazer compartilhado", tone: "3",
  },
  "pill-eco": {
    id: "pill-eco", section: "Localização", kind: "image", src: "", aspectRatio: "1 / 1",
    alt: "Praia da Lagoinha, Ubatuba.", focalPoint: "50% 50%", placeholderLabel: "Praia da Lagoinha", tone: "1",
  },
  "cta-banner": {
    id: "cta-banner", section: "Consulta", kind: "image", src: piscina, aspectRatio: "16 / 9",
    alt: "Piscina do Solar do Forte na Praia da Lagoinha.", focalPoint: "50% 50%", placeholderLabel: "Solar do Forte", tone: "2",
  },
};

export const MOSAIC_CARDS = [
  { col: 1, size: "sm" as const, tag: "Hospedagem", title: "Flats de 20 m²", label: "Flat equipado", alt: "Flat equipado de 20 m²", src: "", tone: "2" as const },
  { col: 1, size: "lg" as const, tag: "Cozinha", title: "Autonomia no seu ritmo", label: "Cozinha equipada", alt: "Cozinha equipada", src: "", tone: "1" as const },
  { col: 2, size: "lg" as const, tag: "Área externa", title: "Piscina com hidro", label: "Piscina do Solar do Forte", alt: "Piscina e jardim do Solar do Forte", src: "/media/solar-sec3-piscina-4x5.webp", tone: "2" as const },
  { col: 2, size: "lg" as const, tag: "Localização", title: "Praia da Lagoinha", label: "Ubatuba · litoral norte", alt: "Praia da Lagoinha em Ubatuba", src: "", tone: "1" as const },
  { col: 3, size: "lg" as const, tag: "Convivência", title: "Churrasqueira e jogos", label: "Lazer compartilhado", alt: "Área de convivência", src: "", tone: "3" as const },
  { col: 3, size: "cta" as const, tag: "Solar do Forte", title: "Consultar datas", label: "Card CTA", alt: "Solar do Forte", src: "", tone: "2" as const },
  { col: 4, size: "lg" as const, tag: "Área verde", title: "Jardim e terraço", label: "Área externa", alt: "Jardim e terraço", src: "", tone: "3" as const },
  { col: 4, size: "sm" as const, tag: "Ubatuba", title: "Sul do litoral", label: "Ubatuba · SP", alt: "Ubatuba, litoral norte de São Paulo", src: "", tone: "1" as const },
  { col: 5, size: "lg" as const, tag: "Conforto", title: "Ar-condicionado", label: "Nos flats", alt: "Ar-condicionado nos flats", src: "", tone: "2" as const },
  { col: 5, size: "sm" as const, tag: "Solar do Forte", title: "Atendimento direto", label: "Consulte a equipe", alt: "Atendimento direto pelo WhatsApp", src: "", tone: "1" as const },
] as const;
