import type { Metadata } from "next";
import { RESORT_FACTS } from "../../config/facts.config";
import { SubpageShell } from "../../components/layout/SubpageShell";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Saiba como o Solar do Forte trata dados de navegação, cookies e informações enviadas em consultas de reserva, em conformidade com a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PoliticaPrivacidadePage() {
  return (
    <SubpageShell
      eyebrow="LGPD · Transparência"
      title="Política de Privacidade"
      lead="Compromisso do Solar do Forte com a privacidade e a proteção dos seus dados durante a navegação e o atendimento de reservas."
      currentPath="/politica-de-privacidade"
      breadcrumbName="Política de Privacidade"
      hideHeaderCtas
    >
      <div className="max-w-3xl space-y-6 text-base leading-relaxed text-[var(--text-secondary)]">
        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            1. Coleta e uso de informações
          </h2>
          <p>
            Este site tem caráter informativo e facilita o contato direto com a equipe do{" "}
            {RESORT_FACTS.nome} pelos WhatsApps ({RESORT_FACTS.telefonesExibicao}) ou e-mail (
            {RESORT_FACTS.emailReservas}). Não realizamos cobrança automática nem armazenamento de
            dados de cartão neste site.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            2. Cookies e preferências
          </h2>
          <p>
            Utilizamos cookies essenciais para manter preferências básicas de navegação (como a sua
            escolha no aviso de privacidade) e métricas agregadas de desempenho. Você pode escolher
            entre aceitar todos os cookies ou manter apenas os essenciais a qualquer momento.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            3. Contato do controlador
          </h2>
          <p>
            Para solicitar esclarecimentos, correção ou exclusão de dados tratados durante o
            atendimento de reservas, entre em contato pelo e-mail {RESORT_FACTS.emailReservas} ou
            pelos WhatsApps {RESORT_FACTS.telefonesExibicao}.
          </p>
        </section>
      </div>
    </SubpageShell>
  );
}
