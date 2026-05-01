import type { Metadata } from "next";

import { DownloadsList } from "@/components/downloads-list";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export const metadata: Metadata = {
  title: "Materiales de clase | Escuela de Oficios",
  description:
    "Descargá materiales publicados, apuntes, guías y archivos de apoyo de Escuela de Oficios Sur Servicios Educativos.",
};

export default function DownloadsPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Descargas"
          title="Materiales de clases y recursos publicados"
          description="Esta sección muestra únicamente contenidos publicados desde el panel administrador. Los archivos se gestionan desde Cloudinary y los registros viven en Neon, pero ahora dentro del mismo lenguaje visual del sitio público."
        />
        <div className="mt-10">
          <DownloadsList />
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
