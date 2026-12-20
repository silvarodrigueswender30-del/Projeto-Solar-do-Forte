export const RESORT_FACTS = {
  nome: "Solar do Forte",
  categoriaGoogle: "Apart-hotel",
  enderecoCompleto: "Rua dos Cravos, 139 — Acesso Condomínio Samola, Praia da Lagoinha, Ubatuba - SP, CEP 11682-430",
  rodoviaReferencia: "Acesso Condomínio Samola · Praia da Lagoinha",
  telefoneExibicao: "(11) 99475-2803",
  telefoneE164: "+5511994752803",
  emailReservas: "contato@solardoforte.com.br",
  googleNota: "4,7",
  googleAvaliacoes: 357,
  googleAvaliacoesFormatado: "357",
  googleDataVerificacao: "dez/2026",
  instagramHandle: "@solardoforte",
  redesSociais: {
    instagram: "https://www.instagram.com/solardoforte/",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Solar+do+Forte+Rua+dos+Cravos+139+Praia+da+Lagoinha+Ubatuba",
  },
} as const;

export const ACCOMMODATIONS_DATA = [
  {
    id: "flat",
    href: "/acomodacoes",
    categoria: "hotel",
    titulo: "Flat de 20 m²",
    metragem: "20 m²",
    capacidade: "2 a 4 pessoas",
    resumo: "Dormitório com cama de casal e solteiro, ar-condicionado e sacada para 2 a 4 pessoas.",
    camas: "Cama de casal e cama de solteiro",
    destaques: ["20 m²", "2 a 4 pessoas", "Sacada"],
    mediaId: "flat",
  },
  {
    id: "cozinha",
    href: "/acomodacoes",
    categoria: "hotel",
    titulo: "Cozinha completa",
    metragem: "Completa",
    capacidade: "Utensílios básicos",
    resumo: "Fogão, forno, geladeira, cafeteira e utensílios para preparar refeições no seu horário.",
    camas: "Fogão, forno, geladeira e cafeteira",
    destaques: ["Fogão e forno", "Geladeira", "Cafeteira"],
    mediaId: "cozinha",
  },
  {
    id: "piscina",
    href: "/lazer",
    categoria: "experiencias",
    titulo: "Piscina com hidromassagem",
    metragem: "Área externa",
    capacidade: "Uso dos hóspedes",
    resumo: "Piscina ao ar livre integrada ao jardim, hidromassagem e terraço tranquilo após o mar.",
    camas: "Piscina, hidromassagem e jardim",
    destaques: ["Hidromassagem", "Jardim", "Terraço"],
    mediaId: "piscina",
  },
  {
    id: "lazer",
    href: "/lazer",
    categoria: "experiencias",
    titulo: "Churrasqueira e jogos",
    metragem: "Convivência",
    capacidade: "Família e amigos",
    resumo: "Espaço de convivência com churrasqueira, bilhar, pingue-pongue e sala de TV.",
    camas: "Churrasqueira e salão de jogos",
    destaques: ["Churrasqueira", "Bilhar", "Pingue-pongue"],
    mediaId: "lazer",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "O que há em cada flat?",
    a: "Os flats têm 20 m², cama de casal e solteiro, ar-condicionado, sacada e cozinha equipada com fogão, forno, geladeira, cafeteira e utensílios básicos.",
  },
  {
    q: "Quais espaços de lazer estão disponíveis?",
    a: "A área comum conta com piscina ao ar livre com hidromassagem, jardim, terraço, churrasqueira, salão de jogos com bilhar e pingue-pongue e sala de TV.",
  },
  {
    q: "Onde fica o Solar do Forte?",
    a: "Na Rua dos Cravos, 139, acesso pelo Condomínio Samola, na Praia da Lagoinha, em Ubatuba, São Paulo.",
  },
  {
    q: "Como consultar datas e valores?",
    a: "Fale com a equipe pelo WhatsApp para consultar disponibilidade e valores da sua estadia.",
  },
] as const;

export const PENDING_CONFIRMATIONS = [
  "Confirmar a cobrança do café da manhã self-service na cobertura.",
  "Confirmar a distância exata da praia.",
  "Confirmar horários oficiais de check-in e check-out.",
  "Confirmar política de pets, estacionamento e enxoval.",
  "Confirmar qual número de WhatsApp deve ser o principal.",
] as const;
