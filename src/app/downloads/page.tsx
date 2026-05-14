import type { Metadata } from "next";

import { DownloadsList } from "@/components/downloads-list";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export const metadata: Metadata = {
  title: "Manuales y especialidades | Escuela de Oficios",
  description:
    "Consultá manuales, especialidades y material de apoyo de Escuela de Oficios Sur Servicios Educativos.",
};

export default function DownloadsPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Descargas"
          title="Tapas de manuales y especialidades"
          description="Acá se muestran las tapas de los manuales de la escuela. Cada tapa corresponde a una especialidad de formación."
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
