"use client";

import Image from "next/image";

const EXPIRATION_DATE = new Date(2026, 5, 7);

export function TemporaryNewsCard() {
  const now = new Date();

  if (now >= EXPIRATION_DATE) {
    return null;
  }

  return (
    <section className="section-shell py-10">
      <article className="surface-card overflow-hidden rounded-[2.2rem] gold-glow">
        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[280px] lg:min-h-[420px]">
            <Image
              src="/gallery/noticia6junio.jpeg"
              alt="Noticia destacada Fundación Sur"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="section-label">Noticia destacada</p>
            <h2 className="mt-5 text-3xl sm:text-4xl">Información importante disponible hasta el 6 de junio</h2>
            <p className="mt-4 text-sm leading-7 text-white/72 sm:text-base">
              Este aviso se muestra en la portada como noticia principal y quedará visible
              hasta el 6 de junio de 2026 inclusive.
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
