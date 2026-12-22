import type { Metadata } from "next";
import { RESORT_FACTS } from "../../config/facts.config";
import { SubpageShell } from "../../components/layout/SubpageShell";

export const metadata: Metadata = {
  title: "Termos & Regras de Hospedagem",
  description:
    "Informações gerais sobre consultas de reserva direta, uso dos flats de 20 m² e convivência nas áreas comuns do Solar do Forte, na Praia da Lagoinha, Ubatuba.",
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermosDeUsoPage() {
  return (
    <SubpageShell
      eyebrow="Solar do Forte · Ubatuba"
      title="Termos & Regras de Hospedagem"
      lead="Diretrizes gerais de uso do site e orientações para planejamento da sua estadia na Praia da Lagoinha."
      currentPath="/termos-de-uso"
      breadcrumbName="Termos de Uso"
      hideHeaderCtas
    >
      <div className="max-w-3xl space-y-6 text-base leading-relaxed text-[var(--text-secondary)]">
        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            1. Consultas e confirmação de reserva
          </h2>
          <p>
            As datas, valores de diárias, horários de check-in e check-out, condições do café da
            manhã na cobertura e demais detalhes da estadia são confirmados diretamente pela equipe
            do {RESORT_FACTS.nome} pelos WhatsApps ({RESORT_FACTS.telefonesExibicao}) ou e-mail (
            {RESORT_FACTS.emailReservas}).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            2. Capacidade e uso dos flats
          </h2>
          <p>
            Os flats de 20 m² comportam de 2 a 4 pessoas, com cozinha equipada, ar-condicionado,
            sacada e banheiro privativo. A quantidade exata de hóspedes deve ser informada no ato da
            reserva.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            3. Convivência nas áreas comuns
          </h2>
          <p>
            A piscina com hidromassagem, as áreas de churrasqueira, o jardim e o salão de jogos são
            espaços compartilhados de convivência familiar. Pedimos respeito aos horários de
            silêncio e às orientações da equipe no local.
          </p>
        </section>
      </div>
    </SubpageShell>
  );
}
