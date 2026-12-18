import type { Metadata } from "next";
import { MEDIA_SLOTS } from "../../config/media.config";
import { SubpageShell } from "../../components/layout/SubpageShell";
import { MediaSlot } from "../../components/ui/MediaSlot";

export const metadata: Metadata = {
  title: "Lazer, Piscinas, Esportes e Eco Lazer no Rio Itamambuca",
  description:
    "Duas piscinas, Complexo Esportivo com Beach Tennis e tênis, recreação a partir de 6 anos e Centro Náutico com caiaque, SUP e Rivercat no Rio Itamambuca.",
  alternates: { canonical: "/lazer-e-eco" },
};

export default function LazerEcoPage() {
  const media = MEDIA_SLOTS["pill-eco"];
  return (
    <SubpageShell
      eyebrow="Piscinas, Esportes e Rio Itamambuca"
      title="Movimento ao ar livre entre o rio, o mar e a mata"
      lead="Estrutura de lazer inclusa na diária e saídas opcionais pelo Centro Náutico no encontro do Rio Itamambuca com a praia."
      currentPath="/lazer-e-eco"
      breadcrumbName="Lazer e Eco"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section className="rounded-[24px] border border-[var(--border-light)] bg-[var(--bg-surface)] p-8">
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Lazer incluso na hospedagem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Duas piscinas em temperatura ambiente, Complexo Esportivo (Beach Tennis, tênis, futebol,
            vôlei e basquete), brinquedoteca, recreação infantil a partir de 6 anos em fins de
            semana, férias e feriados, além de yoga, alongamento, hidroginástica, caminhadas, jogos
            de mesa, sinuca e teatro.
          </p>
        </section>

        <section
          id="eco-lazer"
          data-surface="dark"
          className="rounded-[24px] bg-[var(--bg-dark)] p-8 text-[var(--text-inverse)]"
        >
          <h2 className="font-display text-2xl font-medium">Centro Náutico e Eco Lazer</h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-inverse-muted)]">
            Atividades contratadas à parte: passeios e aluguel de caiaque e stand up paddle no Rio
            Itamambuca, passeio de Rivercat, observação de aves em manguezais e áreas de mata,
            trilhas monitoradas e passeios de bicicleta.
          </p>
        </section>
      </div>

      <div className="mt-8 h-[360px] overflow-hidden rounded-[24px]">
        <MediaSlot
          src={media.src}
          alt={media.alt}
          placeholderLabel="FOTO: Centro Náutico no Rio Itamambuca e área das duas piscinas"
          tone="3"
        />
      </div>
    </SubpageShell>
  );
}
