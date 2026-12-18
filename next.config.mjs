import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd()),
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/o-resort", destination: "/", permanent: true },
      { source: "/o-resort/acomodacoes", destination: "/acomodacoes", permanent: true },
      { source: "/o-resort/atividades", destination: "/lazer", permanent: true },
      { source: "/o-resort/aves-do-itamambuca", destination: "/lazer", permanent: true },
      { source: "/o-resort/gastronomia", destination: "/acomodacoes", permanent: true },
      { source: "/o-resort/spa-armazen", destination: "/", permanent: true },
      { source: "/spa-armazen", destination: "/", permanent: true },
      { source: "/casamentos-e-eventos", destination: "/", permanent: true },
      { source: "/casamentos", destination: "/", permanent: true },
      { source: "/eventos", destination: "/", permanent: true },
      { source: "/acomodacoes/bangalo", destination: "/acomodacoes", permanent: true },
      { source: "/acomodacoes/suite-luxo", destination: "/acomodacoes", permanent: true },
      { source: "/acomodacoes/suite-master", destination: "/acomodacoes", permanent: true },
      { source: "/lazer-e-eco", destination: "/lazer", permanent: true },
      { source: "/gastronomia", destination: "/acomodacoes", permanent: true },
      { source: "/tarifas", destination: "/acomodacoes", permanent: true },
      { source: "/tarifas/:slug*", destination: "/acomodacoes", permanent: true },
      { source: "/condicoes-gerais-da-reserva", destination: "/faq", permanent: true },
      { source: "/contato", destination: "/localizacao", permanent: true },
      { source: "/blog", destination: "/galeria", permanent: true },
    ];
  },
};

export default nextConfig;
