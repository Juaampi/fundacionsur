import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  ),
  title: {
    default: "Escuela de Oficios | Sur Servicios Educativos",
    template: "%s | Escuela de Oficios",
  },
  description:
    "Escuela de Oficios de Fundación Sur Servicios Educativos. Formación técnica, contenidos descargables y gestión de materiales con Neon y Cloudinary.",
  openGraph: {
    title: "Escuela de Oficios | Sur Servicios Educativos",
    description:
      "Capacitación laboral, formación técnica y materiales de clase descargables.",
    type: "website",
    images: ["/brand/fundacion-sur-15-anos-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Escuela de Oficios | Sur Servicios Educativos",
    description:
      "Capacitación laboral, formación técnica y materiales de clase descargables.",
    images: ["/brand/fundacion-sur-15-anos-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${cormorant.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
