import type { Metadata } from "next";
import { SubpageShell } from "../../components/layout/SubpageShell";

export const metadata: Metadata = {
  title: "Piscina, jardim e lazer na Lagoinha",
  description: "Conheça a piscina com hidromassagem, o jardim e os espaços de convivência do Solar do Forte, em Ubatuba.",
  alternates: { canonical: "/lazer" },
};

export default function LazerPage() {
  return (
    <SubpageShell
      eyebrow="Solar do Forte · Ubatuba"
      title="Lazer entre a piscina e o jardim"
      lead="A área comum reúne piscina ao ar livre com hidromassagem, jardim, terraço, churrasqueira, jogos e sala de TV."
      currentPath="/lazer"
      breadcrumbName="Lazer"
    >
      <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
        Consulte datas e valores da sua estadia diretamente com a equipe do Solar do Forte.
      </p>
    </SubpageShell>
  );
}
