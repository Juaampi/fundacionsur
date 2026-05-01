import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper)] px-4">
      <div className="max-w-xl rounded-[2rem] bg-white p-8 text-center shadow-[0_28px_60px_rgba(13,40,48,0.10)]">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
          404
        </p>
        <h1 className="mt-3 font-serif-display text-4xl text-[var(--color-ink)]">
          Página no encontrada
        </h1>
        <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
          El sitio fue modernizado y algunos enlaces pudieron cambiar.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
