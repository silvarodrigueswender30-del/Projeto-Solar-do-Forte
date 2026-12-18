import type { Metadata } from "next";
import { RoomDetailTemplate } from "../../../components/acomodacoes/RoomDetailTemplate";

export const metadata: Metadata = {
  title: "Bangalô (45 m²) entre Jardins Tropicais",
  description:
    "Bangalô de 45 m² no Itamambuca Eco Resort: varanda lateral, decoração em madeira, até 4 hóspedes, vaga em frente e acesso direto à Praia de Itamambuca.",
  alternates: { canonical: "/acomodacoes/bangalo" },
};

export default function BangaloPage() {
  return <RoomDetailTemplate slug="bangalo" />;
}
