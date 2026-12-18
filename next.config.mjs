import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd()),
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/o-resort", destination: "/#essencia", permanent: true },
      { source: "/o-resort/acomodacoes", destination: "/acomodacoes", permanent: true },
      { source: "/o-resort/atividades", destination: "/lazer-e-eco", permanent: true },
      { source: "/o-resort/aves-do-itamambuca", destination: "/lazer-e-eco#eco-lazer", permanent: true },
      { source: "/o-resort/gastronomia", destination: "/gastronomia", permanent: true },
      { source: "/o-resort/spa-armazen", destination: "/spa-armazen", permanent: true },
      { source: "/casamentos", destination: "/casamentos-e-eventos#casamentos", permanent: true },
      { source: "/eventos", destination: "/casamentos-e-eventos#eventos", permanent: true },
      { source: "/tarifas", destination: "/acomodacoes#reserva-direta", permanent: true },
      { source: "/tarifas/:slug*", destination: "/acomodacoes#reserva-direta", permanent: true },
      { source: "/condicoes-gerais-da-reserva", destination: "/faq", permanent: true },
      { source: "/contato", destination: "/localizacao", permanent: true },
      { source: "/blog", destination: "/galeria", permanent: true },
    ];
  },
};

export default nextConfig;
