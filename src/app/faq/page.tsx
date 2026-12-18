import type { Metadata } from "next";
import { FAQ_ITEMS } from "../../config/facts.config";
import { SubpageShell } from "../../components/layout/SubpageShell";

export const metadata: Metadata = {
  title: "Perguntas Frequentes e Condições",
  description:
    "Respostas objetivas sobre localização pé na areia, categorias de hospedagem, lazer incluso, Restaurante Taioba, SPA ArmaZen e casamentos no Itamambuca Eco Resort.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <SubpageShell
      eyebrow="Informações Gerais"
      title="Perguntas frequentes"
      lead="Esclarecimentos diretos sobre hospedagem, estrutura, gastronomia, eventos e canais de reserva do Itamambuca Eco Resort."
      currentPath="/faq"
      breadcrumbName="FAQ"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="space-y-4">
        {FAQ_ITEMS.map((item) => (
          <article
            key={item.q}
            className="rounded-[20px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-display text-xl font-medium text-[var(--text-primary)]">
              {item.q}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">{item.a}</p>
          </article>
        ))}
      </div>
    </SubpageShell>
  );
}
