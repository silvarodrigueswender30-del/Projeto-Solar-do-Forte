import Link from "next/link";
import { EditorialFooter } from "../components/sections/EditorialFooter";
import { buildOmnibeesUrl } from "../config/booking.config";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
          Erro 404 · Página não encontrada
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight sm:text-5xl">
          Este caminho não existe na nossa reserva
        </h1>
        <p className="mt-4 text-base text-[var(--text-secondary)]">
          Retorne à página inicial do Itamambuca Eco Resort ou consulte datas diretamente pela
          Central de Reservas.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center rounded-full bg-[var(--bg-dark)] px-6 py-3 text-sm font-medium text-[var(--text-inverse)] transition hover:bg-[var(--bg-dark-elevated)]"
          >
            Voltar ao início
          </Link>
          <a
            href={buildOmnibeesUrl({ sourceSection: "404" })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border border-[var(--border-light)] bg-[var(--bg-page)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:opacity-85"
          >
            Consultar disponibilidade
          </a>
        </div>
      </main>
      <EditorialFooter />
    </div>
  );
}
