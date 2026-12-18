import type { Metadata } from "next";
import { RoomDetailTemplate } from "../../../components/acomodacoes/RoomDetailTemplate";

export const metadata: Metadata = {
  title: "Suíte Master (46 m²) e Master Casal (36 m²)",
  description:
    "Suíte Master de 46 m² em dois ambientes e Suíte Master Casal (36 m²) no Itamambuca Eco Resort: varanda para a Mata Atlântica, TV 40\" e vaga em frente.",
  alternates: { canonical: "/acomodacoes/suite-master" },
};

export default function SuiteMasterPage() {
  return <RoomDetailTemplate slug="suite-master" />;
}
