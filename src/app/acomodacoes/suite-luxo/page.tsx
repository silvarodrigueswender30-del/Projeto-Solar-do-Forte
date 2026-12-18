import type { Metadata } from "next";
import { RoomDetailTemplate } from "../../../components/acomodacoes/RoomDetailTemplate";

export const metadata: Metadata = {
  title: "Suíte Luxo (40 m²) e Versão PcD",
  description:
    "Suíte Luxo de 40 m² no Itamambuca Eco Resort: varanda conjugada para a Mata Atlântica, até 4 hóspedes, vaga em frente e opções adaptadas PcD. Consulte tarifas no Omnibees.",
  alternates: { canonical: "/acomodacoes/suite-luxo" },
};

export default function SuiteLuxoPage() {
  return <RoomDetailTemplate slug="suite-luxo" />;
}
