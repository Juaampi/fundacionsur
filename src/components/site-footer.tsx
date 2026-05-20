import Image from "next/image";
import Link from "next/link";

import { contactInfo } from "@/services/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-[rgba(7,17,22,0.72)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_0.9fr] lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/brand/fundacion-sur-poster.jpeg"
                alt="Fundación Sur"
                width={72}
                height={72}
                className="h-[72px] w-[72px] object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-sand)]">
                Fundación Sur
              </p>
              <h3 className="font-serif-display text-3xl">
                Formación técnica con impacto real.
              </h3>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/72">
            Servicios educativos con foco en capacitación laboral, seguridad,
            productividad, certificación y trayectorias formativas sostenibles.
          </p>
        </div>
        <div className="space-y-3 text-sm text-white/80">
          <p className="font-semibold uppercase tracking-[0.22em] text-white">
            Contacto
          </p>
          <p>{contactInfo.address}</p>
          <p>{contactInfo.phones.join(" · ")}</p>
          <p>{contactInfo.emails.join(" · ")}</p>
        </div>
        <div className="space-y-3 text-sm text-white/80">
          <p className="font-semibold uppercase tracking-[0.22em] text-white">
            Accesos
          </p>
          <Link href="/downloads" className="block hover:text-white">
            Materiales para alumnos
          </Link>
          <Link href="/admin/login" className="block hover:text-white">
            Panel administrador
          </Link>
          <a href={contactInfo.facebook} className="block hover:text-white">
            Facebook
          </a>
          <a href={contactInfo.youtube} className="block hover:text-white">
            YouTube
          </a>
        </div>
      </div>
      <div className="border-t border-white/8 px-4 py-4 text-xs text-white/55 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <span>
            Fundación Sur Servicios Educativos. Diseño público renovado, panel en /admin y materiales públicos en /downloads.
          </span>
          <a
            href="https://andinaweb.com.ar"
            target="_blank"
            rel="noreferrer"
            className="text-white/60 transition hover:text-white"
          >
            Desarrollado por andinaweb.com.ar
          </a>
        </div>
      </div>
    </footer>
  );
}
