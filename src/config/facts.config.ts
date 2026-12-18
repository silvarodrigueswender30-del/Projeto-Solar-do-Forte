export const RESORT_FACTS = {
  nome: "Solar do Forte",
  categoriaGoogle: "Apart-hotel",
  enderecoCompleto:
    "Rua dos Cravos, 139 (Acesso Condomínio Samola) — Praia da Lagoinha, Ubatuba - SP, CEP 11682-430",
  rodoviaReferencia: "Acesso Condomínio Samola · Sul de Ubatuba",
  geo: { lat: -23.5162, lng: -45.2028 },
  telefoneExibicao: "(11) 99673-5595",
  telefoneE164: "+5511996735595",
  emailReservas: "contato@solardoforte.com.br",
  emailEventos: "contato@solardoforte.com.br",
  googleNota: "4,7",
  googleAvaliacoes: 357,
  googleAvaliacoesFormatado: "357",
  googleDataVerificacao: "dez/2026",
  instagramHandle: "@solardoforte",
  instagramSeguidores: "2,8 mil",
  areaReservaM2: 20,
  areaReservaFormatada: "20 m²",
  totalApartamentosHotel: 20,
  totalQuartosHostel: 0,
  capacidadeCasamentosTaioba: 0,
  horarioTaioba: "22h",
  redesSociais: {
    instagram: "https://www.instagram.com/solardoforte/",
    facebook: "https://www.facebook.com/solardoforte/",
    youtube: "https://www.youtube.com/",
    tiktok: "https://www.tiktok.com/",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Solar+do+Forte+Rua+dos+Cravos+139+Praia+da+Lagoinha+Ubatuba",
  },
  spaMenuUrl: "/lazer-e-eco",
} as const;

export const ACCOMMODATIONS_DATA = [
  {
    id: "suite-luxo",
    href: "/acomodacoes/suite-luxo",
    categoria: "hotel",
    titulo: "Flat",
    metragem: "20 m²",
    capacidade: "2 a 4 pessoas",
    camas: "1 cama de casal e 1 de solteiro",
    resumo:
      "Dormitório com cama de casal e solteiro, ar-condicionado e sacada para 2 a 4 pessoas.",
    destaques: ["20 m²", "2 a 4 pessoas", "Sacada"],
    mediaId: "suite-luxo",
  },
  {
    id: "bangalo",
    href: "/acomodacoes/bangalo",
    categoria: "hotel",
    titulo: "Cozinha equipada",
    metragem: "Completa",
    capacidade: "Autonomia total",
    camas: "Fogão, forno, geladeira e cafeteira",
    resumo:
      "Fogão, forno, geladeira, cafeteira e utensílios para preparar refeições no seu horário.",
    destaques: ["Fogão e forno", "Geladeira", "Cafeteira"],
    mediaId: "bangalo",
  },
  {
    id: "suite-master",
    href: "/acomodacoes/suite-master",
    categoria: "experiencias",
    titulo: "Piscina com hidro",
    metragem: "Área externa",
    capacidade: "Uso dos hóspedes",
    camas: "Jardim e terraço ao ar livre",
    resumo:
      "Piscina ao ar livre integrada ao jardim, hidromassagem e terraço tranquilo após o mar.",
    destaques: ["Hidromassagem", "Jardim", "Terraço"],
    mediaId: "suite-master",
  },
  {
    id: "spa-armazen",
    href: "/lazer-e-eco",
    categoria: "experiencias",
    titulo: "Churrasqueira e jogos",
    metragem: "Convivência",
    capacidade: "Família e amigos",
    camas: "Bilhar, pingue-pongue e sala de TV",
    resumo:
      "Espaço de convivência com churrasqueira, bilhar, pingue-pongue, sala de TV e café na cobertura.",
    destaques: ["Churrasqueira", "Bilhar", "Pingue-pongue"],
    mediaId: "spa-armazen",
  },
] as const;

export interface RoomVariantSpec {
  id: "suite-luxo-pcd" | "suite-master-casal";
  tituloTabPrincipal: string;
  tituloTabVariante: string;
  tituloVariante: string;
  metragem: string;
  capacidade: string;
  maxGuests: number;
  camas: string;
  descricao: string;
  diferenciais: readonly string[];
}

export interface RoomDetailSpec {
  slug: "suite-luxo" | "bangalo" | "suite-master";
  titulo: string;
  eyebrow: string;
  lead: string;
  metragem: string;
  capacidade: string;
  maxGuests: number;
  camas: string;
  vista: string;
  descricaoCompleta: string;
  comodidades: readonly string[];
  observacoesReserva: readonly string[];
  variante?: RoomVariantSpec;
}

export const ROOM_DETAILS: Record<"suite-luxo" | "bangalo" | "suite-master", RoomDetailSpec> = {
  "suite-luxo": {
    slug: "suite-luxo",
    titulo: "Suíte Luxo",
    eyebrow: "40 m² · Até 4 hóspedes · Vista para a Mata Atlântica",
    lead: "Apartamento térreo ou superior com varanda conjugada para a vegetação nativa, balcão americano e vaga em frente à unidade.",
    metragem: "40 m²",
    capacidade: "Até 4 pessoas",
    maxGuests: 4,
    camas: "1 cama de casal e 2 camas de solteiro",
    vista: "Mata Atlântica",
    descricaoCompleta:
      "Com 40 m² de área interna e varanda conjugada aberta para a copa das árvores, a Suíte Luxo acomoda até 4 hóspedes com uma cama de casal e duas de solteiro separadas por balcão americano. Conta com vaga de garagem em frente ao bloco e acesso rápido às piscinas, ao Restaurante Taioba e à trilha para a praia.",
    comodidades: [
      "Varanda conjugada com vista para a Mata Atlântica",
      "Balcão americano divisório",
      "Vaga de garagem em frente ao apartamento",
      "Ar-condicionado e Wi-Fi",
      "TV LCD 32\" com canais a cabo",
      "Frigobar, cofre e telefone",
      "Banheiro privativo com secador de cabelo e kit de amenities",
      "Opção de berço sob consulta",
    ],
    observacoesReserva: [
      "Tarifas dinâmicas consultadas em tempo real no motor oficial Omnibees",
      "Café da manhã incluso na diária",
      "Parcelamento em até 5x no cartão de crédito (impostos e taxas não inclusos)",
      "Estadia mínima pode variar em fins de semana e alta temporada",
    ],
    variante: {
      id: "suite-luxo-pcd",
      tituloTabPrincipal: "Suíte Luxo (40 m²)",
      tituloTabVariante: "Versão Luxo PcD (40 m²)",
      tituloVariante: "Apartamento Luxo PcD",
      metragem: "40 m²",
      capacidade: "Até 3 pessoas",
      maxGuests: 3,
      camas: "1 cama de casal e 1 cama de solteiro",
      descricao:
        "Unidades adaptadas para hóspedes com deficiência ou mobilidade reduzida, mantendo os 40 m² com varanda para a mata, circulação ampla e banheiro totalmente adaptado com barras de apoio.",
      diferenciais: [
        "Banheiro adaptado com barras de apoio e chuveiro acessível",
        "Circulação interna ampla em nível térreo",
        "Vaga de garagem próxima e acesso facilitado",
      ],
    },
  },
  bangalo: {
    slug: "bangalo",
    titulo: "Bangalô",
    eyebrow: "45 m² · Até 4 hóspedes · Jardins Tropicais",
    lead: "Acomodação independente cercada por jardins e árvores nativas, com varanda lateral, madeira na decoração e vaga em frente.",
    metragem: "45 m²",
    capacidade: "Até 4 pessoas",
    maxGuests: 4,
    camas: "1 cama de casal e 2 camas de solteiro",
    vista: "Jardins tropicais e mata",
    descricaoCompleta:
      "Com 45 m² de área interna e varanda lateral privativa, o Bangalô combina decoração praiana rústica com detalhes em madeira e cercado verde ao redor da unidade. Acomoda confortavelmente até 4 pessoas entre adultos e crianças, com vaga de garagem logo em frente e fácil acesso às áreas de lazer.",
    comodidades: [
      "Varanda lateral cercada por jardins tropicais",
      "Elementos de madeira e decoração praiana",
      "Vaga de garagem em frente ao bangalô",
      "Ar-condicionado digital e Wi-Fi",
      "TV LCD 32\" com canais a cabo",
      "Frigobar, cofre e telefone",
      "Banheiro privativo com secador de cabelo e kit de amenities",
      "Opção de berço sob consulta",
    ],
    observacoesReserva: [
      "Tarifas dinâmicas consultadas em tempo real no motor oficial Omnibees",
      "Café da manhã incluso na diária",
      "Parcelamento em até 5x no cartão de crédito (impostos e taxas não inclusos)",
      "Estadia mínima pode variar em fins de semana e alta temporada",
    ],
  },
  "suite-master": {
    slug: "suite-master",
    titulo: "Suíte Master",
    eyebrow: "46 m² (planta casal: 36 m²) · Vista para a Mata Atlântica",
    lead: "Dois ambientes internos divididos por guarda-roupa e varanda ampla para a mata — também na versão dedicada a casais.",
    metragem: "46 m²",
    capacidade: "Até 4 pessoas",
    maxGuests: 4,
    camas: "1 cama de casal e 2 camas de solteiro (dois ambientes)",
    vista: "Mata Atlântica",
    descricaoCompleta:
      "Nossa maior planta hoteleira reúne 46 m² com varanda voltada para a Mata Atlântica. Um guarda-roupa separa o quarto principal com cama de casal da área das duas camas de solteiro, criando dois ambientes funcionais para famílias — além de vaga em frente ao bloco e TV LCD de 40 polegadas.",
    comodidades: [
      "Dois ambientes internos separados por guarda-roupa",
      "Varanda ampla voltada para a Mata Atlântica",
      "Vaga de garagem em frente ao apartamento",
      "Ar-condicionado digital e Wi-Fi",
      "TV LCD 40\" com canais a cabo",
      "Frigobar, cofre e telefone",
      "Banheiro privativo com bancada em pedra, secador e amenities",
      "Opção de berço sob consulta",
    ],
    observacoesReserva: [
      "Tarifas dinâmicas consultadas em tempo real no motor oficial Omnibees",
      "Café da manhã incluso na diária",
      "Parcelamento em até 5x no cartão de crédito (impostos e taxas não inclusos)",
      "Estadia mínima pode variar em fins de semana e alta temporada",
    ],
    variante: {
      id: "suite-master-casal",
      tituloTabPrincipal: "Suíte Master (46 m²)",
      tituloTabVariante: "Master Casal (36 m²)",
      tituloVariante: "Suíte Master Casal",
      metragem: "36 m²",
      capacidade: "Até 2 pessoas",
      maxGuests: 2,
      camas: "1 cama de casal",
      descricao:
        "Planta especial de 36 m² voltada exclusivamente para duas pessoas, com uma cama de casal, varanda conjugada com poltronas frente à mata, TV LCD 40\", ar-condicionado digital e vaga em frente.",
      diferenciais: [
        "Planta reservada para até 2 adultos com cama de casal",
        "Varanda mobiliada aberta para a vegetação",
        "TV LCD 40\" e ar-condicionado digital",
      ],
    },
  },
};

export const SECONDARY_LODGING = [
  {
    id: "hostel",
    titulo: "Hostel Itamambuca",
    subtitulo: "38 quartos a menos de 200 m da praia",
    descricao:
      "Ao lado de uma das piscinas, acomoda até 5 pessoas por quarto (1 cama de casal e 3 de solteiro em beliches de alvenaria), com café da manhã incluso, cozinha coletiva, quiosque e churrasqueiras.",
  },
  {
    id: "camping",
    titulo: "Camping Arborizado",
    subtitulo: "Área sombreada próxima ao mar",
    descricao:
      "Banheiros masculino, feminino e PcD, área de apoio para louça, roupas e preparo de peixes, com acesso à estrutura do resort.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "O Itamambuca Eco Resort fica pé na areia na Praia de Itamambuca?",
    a: "Sim. O resort está na R. Manoel Soares da Silva, 755, dentro de 100.000 m² de reserva particular de Mata Atlântica no encontro do Rio Itamambuca com o mar, com passagem direta à areia.",
  },
  {
    q: "Quais categorias existem no Hotel e qual a diferença para Hostel e Camping?",
    a: "O Hotel 4 estrelas reúne 76 apartamentos e bangalôs: Suíte Luxo (40 m²), Bangalô (45 m²) e Suíte Master (46 m², além da opção casal de 36 m²), com capacidade para até 4 pessoas. Para quem busca hospedagem informal, o complexo conta também com Hostel (38 quartos a menos de 200 m da praia e café da manhã incluso) e área de Camping arborizada.",
  },
  {
    q: "Como consultar disponibilidade e falar com a Central de Reservas?",
    a: "Você pode consultar datas e tarifas diretamente pelo motor oficial Omnibees nos botões do site ou falar com a equipe pelo telefone e WhatsApp (12) 3834-3000 e pelo e-mail reservas@itamambuca.com.br.",
  },
  {
    q: "Quais atividades estão inclusas na diária e quais são contratadas à parte?",
    a: "Estão inclusos o uso das 2 piscinas em temperatura ambiente, Complexo Esportivo (Beach Tennis, tênis, futebol, vôlei e basquete), brinquedoteca, yoga, alongamento, hidroginástica, jogos, sinuca, teatro e recreação para crianças a partir de 6 anos em fins de semana, férias e feriados. No Centro Náutico do Rio Itamambuca, saídas de caiaque, stand up paddle, Rivercat, bicicleta, trilhas monitoradas e observação de aves têm cobrança adicional.",
  },
  {
    q: "Quais restaurantes e bares funcionam dentro do resort?",
    a: "O Restaurante Taioba serve almoço e jantar à la carte até 23h com frutos do mar, peixes, carnes, massas e saladas. Na praia, o Deck Maria Mulata atende com bebidas e porções frente ao mar; na piscina, opera o bar molhado Maria Farinha.",
  },
  {
    q: "Como funciona o atendimento no SPA ArmaZen?",
    a: "Instalado em bangalôs de bambu e piaçava entre lagos de carpas, o SPA ArmaZen realiza massagens, banhos de ofurô, escalda-pés, harmonização energética, drenagens, envoltórios e esfoliações mediante agendamento.",
  },
  {
    q: "O resort recebe casamentos na praia e encontros corporativos?",
    a: "Sim. As cerimônias acontecem na faixa de areia com recepção no Espaço Taioba para até 300 convidados — estrutura equipada com deck externo, salão com acústica para música, gerador e hospedagem nos 76 apartamentos — além dos espaços Deck Maria Mulata, Portinho, Helicônia e Bromélia.",
  },
] as const;

export const WEDDING_DETAILS = {
  eyebrow: "Destination Wedding · Praia de Itamambuca",
  heroTitle: "Casamentos pé na areia no encontro do rio com o mar",
  heroSubtitle:
    "Cerimônia no deck de frente para a Praia de Itamambuca, recepção no Espaço Taioba para até 300 convidados e hospedagem nos 76 apartamentos do resort cercados pela Mata Atlântica.",
  statsBar: [
    { label: "Capacidade do Espaço Taioba", value: "Até 300 convidados" },
    { label: "Hospedagem no resort", value: "76 apartamentos" },
    { label: "Reserva de Mata Atlântica", value: "100.000 m²" },
    { label: "Segurança elétrica", value: "Gerador dedicado" },
  ],
  sections: {
    destination: {
      eyebrow: "Resort Exclusivo",
      title: "Um resort à beira-mar reservado para a sua celebração",
      paragraphs: [
        "O Itamambuca Eco Resort reúne hospedagem e celebração em uma área preservada à beira-mar, permitindo reservar o hotel para acolher noivos, familiares e convidados sem deslocamentos externos.",
        "Nossa equipe acompanha a organização do evento do planejamento ao dia da cerimônia, oferecendo suporte operacional completo, conforto e diferentes possibilidades de montagem junto à praia e aos jardins.",
      ],
    },
    taioba: {
      eyebrow: "A Festa · Arquitetura Caiçara",
      title: "Espaço Taioba para até 300 convidados",
      paragraphs: [
        "Emoldurado por madeira e vegetação nativa, o Espaço Taioba integra clima de praia com estrutura preparada para celebrações noturnas. O deck externo recebe mesas e lounges ao ar livre, enquanto o salão interno abriga banda, DJs, pista de dança e bares com acústica planejada.",
      ],
      infraChecklist: [
        "Cerimônia no deck de frente para a Praia de Itamambuca",
        "Deck externo para montagem de mesas e lounges de recepção",
        "Salão interno com acústica para banda, DJs, pista de dança e bares",
        "Salas de estar e múltiplos espaços de apoio integrados",
        "Toaletes amplos e gerador próprio para suprir eventuais falhas de energia",
      ],
    },
    lodging: {
      eyebrow: "Hospedagem & Estrutura",
      title: "76 apartamentos a poucos passos da areia",
      paragraphs: [
        "Após a recepção, noivos e convidados descansam no próprio complexo entre suítes e bangalôs imersos nos 100.000 m² de Mata Atlântica, com opções de Suíte Luxo (40 m²), Bangalô (45 m²) e Suíte Master (46 m² e planta casal de 36 m²).",
        "O resort também conta com o SPA ArmaZen em bangalôs de bambu para o dia dos noivos e convidados, além dos espaços Deck Maria Mulata, Portinho, Helicônia e Bromélia para pré-wedding, brunch e encontros paralelos.",
      ],
    },
  },
  youtubeFilmId: "lQKmSFmxoJQ",
  youtubeFilmUrl: "https://www.youtube.com/watch?v=lQKmSFmxoJQ",
  otherSpaces: [
    {
      name: "Deck Maria Mulata",
      summary: "Área frente ao mar integrada à faixa de areia para boas-vindas, coquetéis e encontros ao pôr do sol.",
    },
    {
      name: "Portinho",
      summary: "Espaço ao ar livre cercado pelos jardins do resort para celebrações diurnas e pré-weddings.",
    },
    {
      name: "Espaços Helicônia & Bromélia",
      summary: "Salas moduláveis e integráveis para eventos sociais, encontros familiares e apoio operacional.",
    },
  ],
} as const;

/** Exibido APENAS quando ?revisao=1 estiver ativo na URL (nunca no HTML publico). */
export const PENDING_CONFIRMATIONS = [
  "Validar adoção da versão monocromática da logo oficial sobre fundos claro e escuro.",
  "Enviar acervo de fotos e vídeo aéreo originais sem textos sobrepostos (ver 03-design/paridade/LACUNAS.md).",
  "Confirmar status atual do Restaurante Jundu, política pet-friendly e temperatura das piscinas.",
  "Confirmar canal comercial específico de Casamentos/Eventos e eventuais condições de reserva direta.",
] as const;
