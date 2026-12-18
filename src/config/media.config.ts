import type { GalleryPhotoItem } from "../components/acomodacoes/RoomGallery";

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

/**
 * Slots parametrizados de midia do Itamambuca Eco Resort.
 * Fotos reais de acomodacoes, SPA ArmaZen e Gastronomia tratadas em AVIF (800px / 1600px).
 */
export const MEDIA_SLOTS: Record<string, MediaSlotConfig> = {
  "hero-main": {
    id: "hero-main",
    section: "S01 Hero",
    kind: "image",
    src: "",
    aspectRatio: "4 / 5",
    alt: "Encontro do Rio Itamambuca com o mar cercado pela Mata Atlântica ao amanhecer",
    focalPoint: "50% 45%",
    placeholderLabel: "FOTO 01: Encontro do Rio Itamambuca com o mar e a Mata Atlântica",
    tone: "3",
  },
  "hero-slide-2": {
    id: "hero-slide-2",
    section: "S01 Hero Slide 2",
    kind: "image",
    src: "",
    aspectRatio: "4 / 5",
    alt: "Deck de madeira voltado para o encontro do Rio Itamambuca no fim de tarde",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO 02: Deck de madeira sobre o Rio Itamambuca na luz de fim de tarde",
    tone: "2",
  },
  "hero-slide-3": {
    id: "hero-slide-3",
    section: "S01 Hero Slide 3",
    kind: "image",
    src: "",
    aspectRatio: "4 / 5",
    alt: "Bangalôs de bambu e jardins tropicais do SPA ArmaZen no Itamambuca Eco Resort",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO 03: Varandas entre jardins tropicais e faixa de areia de Itamambuca",
    tone: "1",
  },
  "sec3-editorial": {
    id: "sec3-editorial",
    section: "S03 Apresentação",
    kind: "image",
    src: "/media/solar-sec3-piscina-4x5.webp",
    aspectRatio: "4 / 5",
    alt: "Piscina com hidromassagem cercada por deck de madeira, pedras naturais e jardins tropicais do Solar do Forte na Praia da Lagoinha, Ubatuba",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: Piscina com hidromassagem e jardins do Solar do Forte (4:5)",
    tone: "1",
  },
  "showcase-video": {
    id: "showcase-video",
    section: "S02 Showcase",
    kind: "video",
    src: "/media/showcase-desktop.mp4",
    mobileSrc: "/media/showcase-mobile.mp4",
    poster: "/media/showcase-poster.webp",
    aspectRatio: "16 / 9",
    alt: "Vista aérea da Praia de Itamambuca, do Rio Itamambuca e da reserva de Mata Atlântica",
    focalPoint: "50% 50%",
    placeholderLabel: "VÍDEO: Plano aéreo da Praia de Itamambuca, rio e Mata Atlântica (16:9)",
    tone: "1",
  },
  "suite-luxo": {
    id: "suite-luxo",
    section: "S03 Portfólio",
    kind: "image",
    src: "/media/acomodacoes/suite-luxo/01-site-luxo-02-1600.avif",
    srcSet:
      "/media/acomodacoes/suite-luxo/01-site-luxo-02-800.avif 800w, /media/acomodacoes/suite-luxo/01-site-luxo-02-1600.avif 1600w",
    sizes: "(max-width: 767px) 100vw, 50vw",
    aspectRatio: "4 / 5",
    alt: "Suíte Luxo de 40 m² com cama de casal, escrivaninha e varanda aberta para a Mata Atlântica",
    focalPoint: "46% 52%",
    placeholderLabel: "FOTO: Suíte Luxo (40 m²) com varanda para a Mata Atlântica",
    tone: "2",
  },
  bangalo: {
    id: "bangalo",
    section: "S03 Portfólio",
    kind: "image",
    src: "/media/acomodacoes/bangalo/01-site-bangalo-01-1600.avif",
    srcSet:
      "/media/acomodacoes/bangalo/01-site-bangalo-01-800.avif 800w, /media/acomodacoes/bangalo/01-site-bangalo-01-1600.avif 1600w",
    sizes: "(max-width: 767px) 100vw, 50vw",
    aspectRatio: "4 / 5",
    alt: "Bangalô de 45 m² com decoração clara, detalhes em madeira e saída para os jardins",
    focalPoint: "54% 55%",
    placeholderLabel: "FOTO: Bangalô (45 m²) entre jardins tropicais",
    tone: "1",
  },
  "suite-master": {
    id: "suite-master",
    section: "S03 Portfólio",
    kind: "image",
    src: "/media/acomodacoes/suite-master/01-site-master-01-1600.avif",
    srcSet:
      "/media/acomodacoes/suite-master/01-site-master-01-800.avif 800w, /media/acomodacoes/suite-master/01-site-master-01-1600.avif 1600w",
    sizes: "(max-width: 767px) 100vw, 50vw",
    aspectRatio: "4 / 5",
    alt: "Suíte Master de 46 m² com varanda aberta para a Mata Atlântica e poltronas de madeira",
    focalPoint: "50% 52%",
    placeholderLabel: "FOTO: Suíte Master (46 m²) em dois ambientes",
    tone: "2",
  },
  "spa-armazen": {
    id: "spa-armazen",
    section: "S03 Portfólio",
    kind: "image",
    src: "/media/acomodacoes/spa-armazen/01-site-spa-01-spa-01-1600.avif",
    srcSet:
      "/media/acomodacoes/spa-armazen/01-site-spa-01-spa-01-800.avif 800w, /media/acomodacoes/spa-armazen/01-site-spa-01-spa-01-1600.avif 1600w",
    sizes: "(max-width: 767px) 100vw, 50vw",
    aspectRatio: "4 / 5",
    alt: "Ofurô de madeira com pétalas em bangalô de bambu e piaçava do SPA ArmaZen",
    focalPoint: "50% 55%",
    placeholderLabel: "FOTO: SPA ArmaZen em bambu e piaçava entre lagos de carpas",
    tone: "1",
  },
  "gastronomia-taioba": {
    id: "gastronomia-taioba",
    section: "S03 Portfólio",
    kind: "image",
    src: "/media/acomodacoes/gastronomia-taioba/01-site-gastro-02-taioba-grid-01-1600.avif",
    srcSet:
      "/media/acomodacoes/gastronomia-taioba/01-site-gastro-02-taioba-grid-01-800.avif 800w, /media/acomodacoes/gastronomia-taioba/01-site-gastro-02-taioba-grid-01-1600.avif 1600w",
    sizes: "(max-width: 767px) 100vw, 50vw",
    aspectRatio: "4 / 5",
    alt: "Salão interno em arquitetura de madeira do Restaurante Taioba no Itamambuca Eco Resort",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: Restaurante Taioba em madeira e Deck Maria Mulata frente ao mar",
    tone: "3",
  },
  "stats-arch": {
    id: "stats-arch",
    section: "S04 Casamentos",
    kind: "image",
    src: "/media/casamentos/card-deck-casamento-1600.avif",
    srcSet:
      "/media/casamentos/card-deck-casamento-800.avif 800w, /media/casamentos/card-deck-casamento-1600.avif 1600w",
    sizes: "(max-width: 1023px) 100vw, 50vw",
    aspectRatio: "3 / 4",
    alt: "Altar em bambu preparado para cerimônia de casamento no deck entre o Rio Itamambuca e o mar",
    focalPoint: "56% 45%",
    placeholderLabel: "FOTO: Cerimônia de casamento no deck frente ao mar",
    tone: "2",
  },
  "wedding-hero-video": {
    id: "wedding-hero-video",
    section: "Casamentos Hero",
    kind: "video",
    src: "/media/casamentos/casamento-hero-desktop.mp4",
    mobileSrc: "/media/casamentos/casamento-hero-mobile.mp4",
    poster: "/media/casamentos/casamento-hero-poster.webp",
    aspectRatio: "16 / 9",
    alt: "Cenas reais de cerimônia de casamento e recepção na Praia de Itamambuca",
    focalPoint: "50% 45%",
    placeholderLabel: "VÍDEO: Casamentos no Itamambuca Eco Resort",
    tone: "2",
  },
  "wedding-editorial-deck": {
    id: "wedding-editorial-deck",
    section: "Casamentos — Resort Exclusivo",
    kind: "image",
    src: "/media/casamentos/editorial-deck-praia-1600.avif",
    srcSet:
      "/media/casamentos/editorial-deck-praia-800.avif 800w, /media/casamentos/editorial-deck-praia-1600.avif 1600w",
    sizes: "(max-width: 1023px) 100vw, 50vw",
    aspectRatio: "3 / 2",
    alt: "Arranjo aéreo de flores amarelas sobre tenda clara preparada para celebração ao ar livre",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: Decoração floral aérea de casamento em Itamambuca",
    tone: "2",
  },
  "wedding-editorial-taioba": {
    id: "wedding-editorial-taioba",
    section: "Casamentos — Espaço Taioba",
    kind: "image",
    src: "/media/casamentos/editorial-taioba-1600.avif",
    srcSet:
      "/media/casamentos/editorial-taioba-800.avif 800w, /media/casamentos/editorial-taioba-1600.avif 1600w",
    sizes: "(max-width: 1023px) 100vw, 50vw",
    aspectRatio: "3 / 2",
    alt: "Recepção de casamento montada no Espaço Taioba com arquitetura caiçara",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: Espaço Taioba preparado para festa de casamento",
    tone: "2",
  },
  "wedding-editorial-reserva": {
    id: "wedding-editorial-reserva",
    section: "Casamentos — Rio e Hospedagem",
    kind: "image",
    src: "/media/casamentos/editorial-reserva-1600.avif",
    srcSet:
      "/media/casamentos/editorial-reserva-800.avif 800w, /media/casamentos/editorial-reserva-1600.avif 1600w",
    sizes: "(max-width: 1023px) 100vw, 50vw",
    aspectRatio: "3 / 2",
    alt: "Encontro do Rio Itamambuca com o mar cercado pela reserva de Mata Atlântica",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: Rio Itamambuca e praia junto ao resort",
    tone: "3",
  },
  "pill-familias": {
    id: "pill-familias",
    section: "S05 Pilares",
    kind: "image",
    src: "",
    aspectRatio: "1 / 1",
    alt: "Área das duas piscinas e quadras ao ar livre",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: Piscinas",
    tone: "3",
  },
  "pill-casais": {
    id: "pill-casais",
    section: "S05 Pilares",
    kind: "image",
    src: "",
    aspectRatio: "1 / 1",
    alt: "Banho de ofurô e massagem no SPA ArmaZen",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: SPA ArmaZen",
    tone: "2",
  },
  "pill-casamentos": {
    id: "pill-casamentos",
    section: "S05 Pilares",
    kind: "image",
    src: "",
    aspectRatio: "1 / 1",
    alt: "Cerimônia pé na areia na Praia de Itamambuca",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: Casamento",
    tone: "1",
  },
  "pill-eco": {
    id: "pill-eco",
    section: "S05 Pilares",
    kind: "image",
    src: "",
    aspectRatio: "1 / 1",
    alt: "Caiaque no Rio Itamambuca junto ao manguezal e à mata",
    focalPoint: "50% 50%",
    placeholderLabel: "FOTO: Caiaque no rio",
    tone: "3",
  },
  "cta-banner": {
    id: "cta-banner",
    section: "S10 Banner CTA",
    kind: "image",
    src: "",
    aspectRatio: "16 / 9",
    alt: "Caminhada na Praia de Itamambuca ao entardecer em frente ao resort",
    focalPoint: "50% 40%",
    placeholderLabel: "FOTO: Praia de Itamambuca ao entardecer frente ao resort (16:9)",
    tone: "2",
  },
};

export const ROOM_GALLERIES: Record<
  | "suite-luxo"
  | "suite-luxo-pcd"
  | "bangalo"
  | "suite-master"
  | "suite-master-casal"
  | "spa-armazen"
  | "gastronomia-taioba",
  readonly GalleryPhotoItem[]
> = {
  "suite-luxo": [
    {
      id: "luxo-01",
      src: "/media/acomodacoes/suite-luxo/01-site-luxo-02-1600.avif",
      src800: "/media/acomodacoes/suite-luxo/01-site-luxo-02-800.avif",
      alt: "Suíte Luxo 40 m² com cama de casal, bancada de madeira e varanda para a Mata Atlântica",
    },
    {
      id: "luxo-02",
      src: "/media/acomodacoes/suite-luxo/02-site-luxo-05-1600.avif",
      src800: "/media/acomodacoes/suite-luxo/02-site-luxo-05-800.avif",
      alt: "Varanda privativa da Suíte Luxo cercada por jardins tropicais",
    },
    {
      id: "luxo-03",
      src: "/media/acomodacoes/suite-luxo/03-site-luxo-06-1600.avif",
      src800: "/media/acomodacoes/suite-luxo/03-site-luxo-06-800.avif",
      alt: "Fachada térrea das unidades Luxo integrada à vegetação de Itamambuca",
    },
    {
      id: "luxo-04",
      src: "/media/acomodacoes/suite-luxo/04-site-luxo-03-1600.avif",
      src800: "/media/acomodacoes/suite-luxo/04-site-luxo-03-800.avif",
      alt: "Detalhe da cama de casal, iluminação aconchegante e TV na Suíte Luxo",
    },
    {
      id: "luxo-05",
      src: "/media/acomodacoes/suite-luxo/05-site-luxo-01-1600.avif",
      src800: "/media/acomodacoes/suite-luxo/05-site-luxo-01-800.avif",
      alt: "Banheiro privativo com espelho iluminado, bancada e box em vidro da Suíte Luxo",
    },
  ],
  "suite-luxo-pcd": [
    {
      id: "pcd-01",
      src: "/media/acomodacoes/suite-luxo-pcd/01-omnibees-728752-1600.avif",
      src800: "/media/acomodacoes/suite-luxo-pcd/01-omnibees-728752-800.avif",
      alt: "Suíte Luxo PcD com circulação ampla, cama de casal e sofá-cama",
    },
    {
      id: "pcd-02",
      src: "/media/acomodacoes/suite-luxo-pcd/02-omnibees-728750-1600.avif",
      src800: "/media/acomodacoes/suite-luxo-pcd/02-omnibees-728750-800.avif",
      alt: "Cama de casal e iluminação de cabeceira na unidade adaptada Luxo PcD",
    },
    {
      id: "pcd-03",
      src: "/media/acomodacoes/suite-luxo-pcd/03-omnibees-728751-1600.avif",
      src800: "/media/acomodacoes/suite-luxo-pcd/03-omnibees-728751-800.avif",
      alt: "Vista interna da Suíte Luxo PcD com cortinas e ar-condicionado",
    },
    {
      id: "pcd-04",
      src: "/media/acomodacoes/suite-luxo-pcd/04-omnibees-728753-1600.avif",
      src800: "/media/acomodacoes/suite-luxo-pcd/04-omnibees-728753-800.avif",
      alt: "Apoio lateral com cama auxiliar e acesso largo às portas na Suíte Luxo PcD",
    },
    {
      id: "pcd-05",
      src: "/media/acomodacoes/suite-luxo-pcd/05-omnibees-728754-1600.avif",
      src800: "/media/acomodacoes/suite-luxo-pcd/05-omnibees-728754-800.avif",
      alt: "Banheiro adaptado da Suíte Luxo PcD com barras de apoio na pia e box",
    },
    {
      id: "pcd-06",
      src: "/media/acomodacoes/suite-luxo-pcd/06-omnibees-728755-1600.avif",
      src800: "/media/acomodacoes/suite-luxo-pcd/06-omnibees-728755-800.avif",
      alt: "Lavatório acessível e barras de segurança no banheiro PcD",
    },
    {
      id: "pcd-07",
      src: "/media/acomodacoes/suite-luxo-pcd/07-omnibees-728756-1600.avif",
      src800: "/media/acomodacoes/suite-luxo-pcd/07-omnibees-728756-800.avif",
      alt: "Vão amplo de entrada e bancada inferior livre no banheiro da Suíte Luxo PcD",
    },
  ],
  bangalo: [
    {
      id: "bangalo-01",
      src: "/media/acomodacoes/bangalo/01-site-bangalo-01-1600.avif",
      src800: "/media/acomodacoes/bangalo/01-site-bangalo-01-800.avif",
      alt: "Bangalô de 45 m² com cama de casal e porta aberta para os jardins",
    },
    {
      id: "bangalo-02",
      src: "/media/acomodacoes/bangalo/02-omnibees-1611193-1600.avif",
      src800: "/media/acomodacoes/bangalo/02-omnibees-1611193-800.avif",
      alt: "Fachada externa do Bangalô com varanda coberta, pedras e palmeiras",
    },
    {
      id: "bangalo-03",
      src: "/media/acomodacoes/bangalo/03-site-bangalo-02-1600.avif",
      src800: "/media/acomodacoes/bangalo/03-site-bangalo-02-800.avif",
      alt: "Ambiente de estar do Bangalô com duas camas de solteiro, armário em madeira e mesa",
    },
    {
      id: "bangalo-04",
      src: "/media/acomodacoes/bangalo/04-omnibees-1611187-1600.avif",
      src800: "/media/acomodacoes/bangalo/04-omnibees-1611187-800.avif",
      alt: "Cama de casal com cabeceira amadeirada e enxoval praiano no Bangalô",
    },
    {
      id: "bangalo-05",
      src: "/media/acomodacoes/bangalo/05-omnibees-1611188-1600.avif",
      src800: "/media/acomodacoes/bangalo/05-omnibees-1611188-800.avif",
      alt: "Vista ampla do Bangalô destacando TV, mesa de apoio e luminárias em fibra",
    },
    {
      id: "bangalo-06",
      src: "/media/acomodacoes/bangalo/06-omnibees-1611192-1600.avif",
      src800: "/media/acomodacoes/bangalo/06-omnibees-1611192-800.avif",
      alt: "Varanda lateral privativa do Bangalô cercada por jardim",
    },
    {
      id: "bangalo-07",
      src: "/media/acomodacoes/bangalo/07-site-bangalo-03-1600.avif",
      src800: "/media/acomodacoes/bangalo/07-site-bangalo-03-800.avif",
      alt: "Banheiro iluminado do Bangalô com cuba de apoio, granito e ducha em vidro",
    },
  ],
  "suite-master": [
    {
      id: "master-01",
      src: "/media/acomodacoes/suite-master/01-site-master-01-1600.avif",
      src800: "/media/acomodacoes/suite-master/01-site-master-01-800.avif",
      alt: "Suíte Master de 46 m² com varanda aberta para a Mata Atlântica",
    },
    {
      id: "master-02",
      src: "/media/acomodacoes/suite-master/02-site-master-02-1600.avif",
      src800: "/media/acomodacoes/suite-master/02-site-master-02-800.avif",
      alt: "Quarto da Suíte Master com cama de casal, aparador rústico e TV 40 polegadas",
    },
    {
      id: "master-03",
      src: "/media/acomodacoes/suite-master/03-site-master-06-1600.avif",
      src800: "/media/acomodacoes/suite-master/03-site-master-06-800.avif",
      alt: "Varanda da Suíte Master com poltronas de madeira voltadas para a floresta",
    },
    {
      id: "master-04",
      src: "/media/acomodacoes/suite-master/04-site-master-05-1600.avif",
      src800: "/media/acomodacoes/suite-master/04-site-master-05-800.avif",
      alt: "Alameda arborizada e acesso externo aos apartamentos Master",
    },
    {
      id: "master-05",
      src: "/media/acomodacoes/suite-master/05-site-master-07-1600.avif",
      src800: "/media/acomodacoes/suite-master/05-site-master-07-800.avif",
      alt: "Bloco da Suíte Master iluminado ao anoitecer sob a Mata Atlântica",
    },
    {
      id: "master-06",
      src: "/media/acomodacoes/suite-master/06-site-master-03-1600.avif",
      src800: "/media/acomodacoes/suite-master/06-site-master-03-800.avif",
      alt: "Banheiro amplo da Suíte Master com bancada em granito e espelho duplo",
    },
    {
      id: "master-07",
      src: "/media/acomodacoes/suite-master/07-omnibees-1613974-1600.avif",
      src800: "/media/acomodacoes/suite-master/07-omnibees-1613974-800.avif",
      alt: "Suíte Master em tons terracota com portas de vidro para a varanda na mata",
    },
    {
      id: "master-08",
      src: "/media/acomodacoes/suite-master/08-omnibees-1613975-1600.avif",
      src800: "/media/acomodacoes/suite-master/08-omnibees-1613975-800.avif",
      alt: "Guarda-roupa em madeira dividindo os dois ambientes da Suíte Master",
    },
    {
      id: "master-09",
      src: "/media/acomodacoes/suite-master/09-omnibees-1613968-1600.avif",
      src800: "/media/acomodacoes/suite-master/09-omnibees-1613968-800.avif",
      alt: "Segundo ambiente da Suíte Master com duas camas de solteiro",
    },
    {
      id: "master-10",
      src: "/media/acomodacoes/suite-master/10-omnibees-1613973-1600.avif",
      src800: "/media/acomodacoes/suite-master/10-omnibees-1613973-800.avif",
      alt: "Ângulo interno da Suíte Master voltado para a varanda entre as árvores",
    },
    {
      id: "master-11",
      src: "/media/acomodacoes/suite-master/11-omnibees-1613981-1600.avif",
      src800: "/media/acomodacoes/suite-master/11-omnibees-1613981-800.avif",
      alt: "Banheiro privativo em granito da ala clássica da Suíte Master",
    },
  ],
  "suite-master-casal": [
    {
      id: "casal-01",
      src: "/media/acomodacoes/suite-master-casal/01-omnibees-690403-1600.avif",
      src800: "/media/acomodacoes/suite-master-casal/01-omnibees-690403-800.avif",
      alt: "Suíte Master Casal 36 m² com cama de casal e varanda voltada para a mata",
    },
    {
      id: "casal-02",
      src: "/media/acomodacoes/suite-master-casal/02-omnibees-690404-1600.avif",
      src800: "/media/acomodacoes/suite-master-casal/02-omnibees-690404-800.avif",
      alt: "Interior da Suíte Master Casal com TV 40 polegadas e mobiliário em madeira",
    },
    {
      id: "casal-03",
      src: "/media/acomodacoes/suite-master-casal/03-omnibees-690406-1600.avif",
      src800: "/media/acomodacoes/suite-master-casal/03-omnibees-690406-800.avif",
      alt: "Varanda conjugada da Suíte Master Casal com vista para a Mata Atlântica",
    },
    {
      id: "casal-04",
      src: "/media/acomodacoes/suite-master-casal/04-omnibees-690405-1600.avif",
      src800: "/media/acomodacoes/suite-master-casal/04-omnibees-690405-800.avif",
      alt: "Banheiro privativo da Suíte Master Casal com espelho amplo e cuba sobreposta",
    },
  ],
  "spa-armazen": [
    {
      id: "spa-01",
      src: "/media/acomodacoes/spa-armazen/01-site-spa-01-spa-01-1600.avif",
      src800: "/media/acomodacoes/spa-armazen/01-site-spa-01-spa-01-800.avif",
      alt: "Ofurô de madeira com pétalas no bangalô de bambu do SPA ArmaZen",
    },
    {
      id: "spa-02",
      src: "/media/acomodacoes/spa-armazen/02-site-spa-02-spa-02-1600.avif",
      src800: "/media/acomodacoes/spa-armazen/02-site-spa-02-spa-02-800.avif",
      alt: "Banho de imersão à luz de velas no SPA ArmaZen",
    },
    {
      id: "spa-03",
      src: "/media/acomodacoes/spa-armazen/03-site-spa-03-spa-03-1600.avif",
      src800: "/media/acomodacoes/spa-armazen/03-site-spa-03-spa-03-800.avif",
      alt: "Sala de terapias em bambu e deck de madeira no SPA ArmaZen",
    },
    {
      id: "spa-04",
      src: "/media/acomodacoes/spa-armazen/04-site-spa-04-spa-05-1600.avif",
      src800: "/media/acomodacoes/spa-armazen/04-site-spa-04-spa-05-800.avif",
      alt: "Atendimento de reflexologia e massagem podal no SPA ArmaZen",
    },
    {
      id: "spa-05",
      src: "/media/acomodacoes/spa-armazen/05-site-spa-05-spa-armazen-min-1600.avif",
      src800: "/media/acomodacoes/spa-armazen/05-site-spa-05-spa-armazen-min-800.avif",
      alt: "Bangalôs de bambu e piaçava do SPA ArmaZen cercados por lago de carpas",
    },
  ],
  "gastronomia-taioba": [
    {
      id: "gastro-01",
      src: "/media/acomodacoes/gastronomia-taioba/01-site-gastro-02-taioba-grid-01-1600.avif",
      src800: "/media/acomodacoes/gastronomia-taioba/01-site-gastro-02-taioba-grid-01-800.avif",
      alt: "Salão interno com pilares em madeira do Restaurante Taioba",
    },
    {
      id: "gastro-02",
      src: "/media/acomodacoes/gastronomia-taioba/02-site-gastro-06-maria-mulata-1600.avif",
      src800: "/media/acomodacoes/gastronomia-taioba/02-site-gastro-06-maria-mulata-800.avif",
      alt: "Deck Maria Mulata ao entardecer de frente para o encontro do rio com o mar",
    },
    {
      id: "gastro-03",
      src: "/media/acomodacoes/gastronomia-taioba/03-site-gastro-07-maria-farinha-1600.avif",
      src800: "/media/acomodacoes/gastronomia-taioba/03-site-gastro-07-maria-farinha-800.avif",
      alt: "Bar molhado Maria Farinha integrado à piscina e aos jardins do resort",
    },
    {
      id: "gastro-04",
      src: "/media/acomodacoes/gastronomia-taioba/04-site-gastro-03-taioba-grid-02-1600.avif",
      src800: "/media/acomodacoes/gastronomia-taioba/04-site-gastro-03-taioba-grid-02-800.avif",
      alt: "Prato de frutos do mar da cozinha à la carte do Restaurante Taioba",
    },
    {
      id: "gastro-05",
      src: "/media/acomodacoes/gastronomia-taioba/05-site-gastro-04-taioba-grid-03-1600.avif",
      src800: "/media/acomodacoes/gastronomia-taioba/05-site-gastro-04-taioba-grid-03-800.avif",
      alt: "Peixe grelhado servido à mesa no Restaurante Taioba",
    },
    {
      id: "gastro-06",
      src: "/media/acomodacoes/gastronomia-taioba/06-site-gastro-05-taioba-grid-04-1600.avif",
      src800: "/media/acomodacoes/gastronomia-taioba/06-site-gastro-05-taioba-grid-04-800.avif",
      alt: "Sobremesa artesanal do cardápio do Restaurante Taioba",
    },
    {
      id: "gastro-07",
      src: "/media/acomodacoes/gastronomia-taioba/07-site-gastro-01-rest-taioba-01-1600.avif",
      src800: "/media/acomodacoes/gastronomia-taioba/07-site-gastro-01-rest-taioba-01-800.avif",
      alt: "Vista panorâmica do salão aberto do Restaurante Taioba junto ao jardim",
    },
  ],
};

export const WEDDING_GALLERIES: Record<"cerimonias" | "recepcao", readonly GalleryPhotoItem[]> = {
  cerimonias: [
    {
      id: "cerimonia-01",
      src: "/media/casamentos/cerimonia-01-1600.avif",
      src800: "/media/casamentos/cerimonia-01-800.avif",
      alt: "Cerimônia de casamento montada no deck frente à Praia de Itamambuca",
    },
    {
      id: "cerimonia-02",
      src: "/media/casamentos/cerimonia-02-1600.avif",
      src800: "/media/casamentos/cerimonia-02-800.avif",
      alt: "Ambientação de altar ao ar livre no encontro do rio com o mar",
    },
    {
      id: "cerimonia-03",
      src: "/media/casamentos/cerimonia-03-1600.avif",
      src800: "/media/casamentos/cerimonia-03-800.avif",
      alt: "Altar em bambu e flores brancas preparado no deck frente ao mar",
    },
    {
      id: "cerimonia-04",
      src: "/media/casamentos/cerimonia-04-1600.avif",
      src800: "/media/casamentos/cerimonia-04-800.avif",
      alt: "Passarela de madeira preparada para entrada dos noivos frente à praia",
    },
    {
      id: "cerimonia-05",
      src: "/media/casamentos/cerimonia-05-1600.avif",
      src800: "/media/casamentos/cerimonia-05-800.avif",
      alt: "Cerimônia diurna em deck de madeira integrado à paisagem costeira de Ubatuba",
    },
    {
      id: "cerimonia-06",
      src: "/media/casamentos/cerimonia-06-1600.avif",
      src800: "/media/casamentos/cerimonia-06-800.avif",
      alt: "Visão aberta da cerimônia no deck com vegetação atlântica e faixa de areia ao fundo",
    },
  ],
  recepcao: [
    {
      id: "recepcao-01",
      src: "/media/casamentos/recepcao-01-1600.avif",
      src800: "/media/casamentos/recepcao-01-800.avif",
      alt: "Recepção ao ar livre entre os jardins tropicais do Itamambuca Eco Resort",
    },
    {
      id: "recepcao-02",
      src: "/media/casamentos/recepcao-02-1600.avif",
      src800: "/media/casamentos/recepcao-02-800.avif",
      alt: "Salão do Espaço Taioba preparado com iluminação de festa e pista para até 300 convidados",
    },
    {
      id: "recepcao-03",
      src: "/media/casamentos/recepcao-03-1600.avif",
      src800: "/media/casamentos/recepcao-03-800.avif",
      alt: "Montagem de mesas e lounges para convidados no Espaço Taioba",
    },
    {
      id: "recepcao-04",
      src: "/media/casamentos/recepcao-04-1600.avif",
      src800: "/media/casamentos/recepcao-04-800.avif",
      alt: "Decoração floral e disposição de salão em arquitetura caiçara no Espaço Taioba",
    },
    {
      id: "recepcao-05",
      src: "/media/casamentos/recepcao-05-1600.avif",
      src800: "/media/casamentos/recepcao-05-800.avif",
      alt: "Ambiente interno do Espaço Taioba preparado para música, jantar e recepção",
    },
    {
      id: "recepcao-06",
      src: "/media/casamentos/recepcao-06-1600.avif",
      src800: "/media/casamentos/recepcao-06-800.avif",
      alt: "Integração entre deck externo e área social durante recepção de casamento",
    },
  ],
};

export const MOSAIC_CARDS = [
  { col: 1, size: "sm" as const, tag: "Praia", title: "Pé na areia", label: "FOTO: Faixa de areia de Itamambuca", tone: "3" as const },
  { col: 1, size: "lg" as const, tag: "Rio", title: "Centro Náutico", label: "FOTO: Caiaque no Rio Itamambuca", tone: "1" as const },
  { col: 2, size: "lg" as const, tag: "Hotel", title: "Bangalô 45 m²", label: "FOTO: Bangalô entre jardins", tone: "2" as const },
  { col: 2, size: "lg" as const, tag: "Bem-estar", title: "SPA ArmaZen", label: "FOTO: Ofurô e lagos de carpas", tone: "1" as const },
  { col: 3, size: "lg" as const, tag: "Gastronomia", title: "Restaurante Taioba", label: "FOTO: Salão em madeira do Taioba", tone: "2" as const },
  { col: 3, size: "cta" as const, tag: "Central de Reservas", title: "Consultar datas", label: "Card CTA", tone: "2" as const },
  { col: 4, size: "lg" as const, tag: "Beira-mar", title: "Deck Maria Mulata", label: "FOTO: Deck de madeira frente ao mar", tone: "3" as const },
  { col: 4, size: "sm" as const, tag: "Lazer", title: "Duas piscinas", label: "FOTO: Piscinas e Bar Maria Farinha", tone: "3" as const },
  { col: 4, size: "lg" as const, tag: "Celebrações", title: "Casamentos na praia", label: "FOTO: Cerimônia na areia de Itamambuca", tone: "2" as const },
  { col: 5, size: "lg" as const, tag: "Esportes", title: "Beach Tennis e tênis", label: "FOTO: Quadras no complexo esportivo", tone: "1" as const },
  { col: 5, size: "sm" as const, tag: "Mata Atlântica", title: "Trilhas e aves", label: "FOTO: Observação de aves na reserva", tone: "1" as const },
] as const;
