"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { contactInfo } from "@/services/site-content";

const navItems = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#cursos", label: "Cursos" },
  { href: "/#institucional", label: "Institucional" },
  { href: "/#galeria", label: "Galería" },
  { href: "/downloads", label: "Materiales" },
  { href: "/#articulos", label: "Artículos" },
  { href: "/#contacto", label: "Contacto" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="header-brand" onClick={() => setOpen(false)}>
          <div className="header-brand-icon overflow-hidden">
            <Image
              src="/brand/fundacion-sur-poster.jpeg"
              alt="Fundación Sur"
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="header-brand-text">
            <span className="header-brand-label">Fundación Sur</span>
            <span className="header-brand-name">Servicios Educativos</span>
          </div>
        </Link>

        <nav className="header-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="header-nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={`https://wa.me/${contactInfo.whatsapp}?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20las%20capacitaciones.`}
            target="_blank"
            rel="noreferrer"
            className="primary-button hidden sm:inline-flex"
          >
            Consultar
          </a>

          <button
            type="button"
            className="header-action-button lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Abrir menú"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="border-t border-white/8 bg-black/80 backdrop-blur-md lg:hidden"
          id="mobile-nav"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="header-nav-link rounded-lg px-4 py-2"
              >
                {item.label}
              </Link>
            ))}

            <a
              href={`https://wa.me/${contactInfo.whatsapp}?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20las%20capacitaciones.`}
              target="_blank"
              rel="noreferrer"
              className="primary-button w-full justify-center"
              onClick={() => setOpen(false)}
            >
              Consultar ahora
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
