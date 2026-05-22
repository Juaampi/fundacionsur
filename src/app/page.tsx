import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, LockKeyhole, Play, ShieldCheck } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TemporaryNewsCard } from "@/components/temporary-news-card";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { formatDate } from "@/lib/utils";
import {
  contactInfo,
  featuredVideos,
  galleryMedia,
  galleryImages,
  heroMetrics,
  institutionalCopy,
  institutionalPillars,
  newsItems,
  programs,
} from "@/services/site-content";

const courseImages = [
  "/images/courses/course-motoniveladora.jpeg",
  "/images/courses/course-grua.jpeg",
  "/images/courses/course-incompany.jpeg",
];

export default function HomePage() {
  const titleParts = institutionalCopy.title.split(" ");
  const accentWord = titleParts.pop();

  return (
    <div className="page-shell text-[var(--color-text)]">
      <SiteHeader />

      <main>
        <section id="inicio" className="hero-full relative overflow-hidden border-b border-white/8">
          <div className="hero-background">
            <Image
              src="/images/hero/training-team.jpg"
              alt="Capacitación práctica en maquinaria pesada"
              fill
              priority
              className="hero-background-img"
            />
          </div>

          <div className="hero-overlay-primary" />
          <div className="hero-overlay-secondary" />

          <div className="hero-content">
            <div className="hero-content-inner lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:gap-10 lg:space-y-0">
              <div className="space-y-10">
                <div className="hero-eyebrow">{institutionalCopy.eyebrow}</div>

                <h1 className="hero-title max-w-6xl">
                  {titleParts.join(" ")}{" "}
                  <span className="hero-title-accent">{accentWord}</span>
                </h1>

                <p className="hero-description max-w-3xl">
                  {institutionalCopy.subtitle}
                </p>

                <div className="hero-actions">
                  <a
                    href={`https://wa.me/${contactInfo.whatsapp}?text=Hola%2C%20quiero%20información%20sobre%20los%20cursos.`}
                    target="_blank"
                    rel="noreferrer"
                    className="primary-button"
                  >
                    <ArrowRight className="h-4 w-4" />
                    Pedir información
                  </a>

                  <Link href="/#galeria" className="secondary-button">
                    Ver galería
                  </Link>
                </div>

                <div className="hero-tags">
                  <span className="hero-tag">Formación profesional</span>
                  <span className="hero-tag">Certificación laboral</span>
                  <span className="hero-tag">Capacitación in company</span>
                </div>
              </div>

              <div className="surface-card mt-6 flex items-center justify-center rounded-[2rem] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(8,37,74,0.18))] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.28)] lg:mt-0">
                <div className="text-center">
                  <BrandLogo
                    size={190}
                    priority
                    className="mx-auto h-[190px] w-[190px]"
                  />
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-sand)]">
                    Identidad institucional
                  </p>
                  <p className="mt-2 text-sm text-white/72">
                    Escuela de Oficios · 15 años
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell py-10 sm:py-14">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {heroMetrics.map((metric) => (
              <article
                key={metric.label}
                className="surface-card rounded-[1.75rem] px-5 py-6"
              >
                <strong className="block font-display text-3xl font-black text-white">
                  {metric.value}
                </strong>
                <p className="mt-2 text-sm leading-6 text-white/62">{metric.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell pb-8">
          <div className="surface-card rounded-[2.3rem] px-8 py-8 text-center gold-glow">
            <p className="mx-auto max-w-4xl font-display text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
              Sumá el conocimiento y la experiencia y lográ como resultado el saber hacer.
            </p>
          </div>
        </section>

        <TemporaryNewsCard />

        <section className="section-shell py-16">
          <SectionHeading
            eyebrow="Ecosistema digital"
            title="El diseño moderno convive con materiales, panel y contenido real"
            description="La web pública mantiene el look nuevo, mientras el panel administrador y la sección de materiales siguen funcionando dentro del mismo proyecto."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <article className="surface-card rounded-[2rem] p-6">
              <div className="mb-4 inline-flex rounded-2xl bg-white/8 p-3 text-[var(--color-accent)]">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-black text-white">Materiales para alumnos</h3>
              <p className="mt-3 text-sm text-white/72">
                La sección pública de materiales sigue viva en <span className="text-white">/downloads</span>, integrada al mismo estilo y lista para mostrar lo publicado desde admin.
              </p>
              <Link href="/downloads" className="mt-5 inline-flex text-sm font-semibold text-[var(--color-accent)]">
                Ir a materiales
              </Link>
            </article>

            <article className="surface-card rounded-[2rem] p-6">
              <div className="mb-4 inline-flex rounded-2xl bg-white/8 p-3 text-[var(--color-accent)]">
                <LockKeyhole className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-black text-white">Panel administrador</h3>
              <p className="mt-3 text-sm text-white/72">
                El panel se conserva para cargar contenido, guardar borradores y publicar materiales sin modificar la experiencia pública del sitio.
              </p>
              <Link href="/admin/login" className="mt-5 inline-flex text-sm font-semibold text-[var(--color-accent)]">
                Entrar al admin
              </Link>
            </article>

            <article className="surface-card rounded-[2rem] p-6">
              <div className="mb-4 inline-flex rounded-2xl bg-white/8 p-3 text-[var(--color-accent)]">
                <Play className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-black text-white">Más contenido visible</h3>
              <p className="mt-3 text-sm text-white/72">
                Recuperamos institucional, cursos, videos, galería, artículos y contacto para que la home no vuelva a sentirse vacía o genérica.
              </p>
              <Link href="/#galeria" className="mt-5 inline-flex text-sm font-semibold text-[var(--color-accent)]">
                Ver galería
              </Link>
            </article>
          </div>
        </section>

        <section id="institucional" className="section-shell py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="Quiénes somos"
                title={institutionalCopy.aboutTitle}
                description="Una institución enfocada en desempeño técnico real, empleabilidad y formación ligada al contexto productivo."
              />

              <div className="mt-8 grid gap-5">
                {institutionalCopy.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-8 text-white/72">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[0.74fr_1.26fr]">
              <div className="surface-card rounded-[2rem] p-4">
                <div className="flex min-h-[320px] items-center justify-center rounded-[1.6rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),rgba(143,211,255,0.08)_36%,rgba(8,37,74,0.35)_100%)] px-4 py-8">
                  <div className="text-center">
                    <BrandLogo size={170} className="mx-auto h-[170px] w-[170px]" />
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
                      Nuevo emblema institucional
                    </p>
                  </div>
                </div>
              </div>

              <div className="surface-card rounded-[2rem] p-4">
                <div className="grid gap-4">
                  {galleryImages.slice(0, 3).map((image) => (
                    <div key={image} className="relative h-32 overflow-hidden rounded-[1.35rem]">
                      <Image
                        src={image}
                        alt="Galería institucional"
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell py-16">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="surface-card rounded-[2rem] p-6">
              <p className="section-label">Qué hacemos</p>
              <h2 className="mt-5">Formación y capacitación para contextos productivos exigentes</h2>
              <div className="mt-6 grid gap-4">
                {institutionalCopy.differentiationBullets.map((bullet) => (
                  <div key={bullet} className="flex gap-3 text-sm leading-7 text-white/72">
                    <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {institutionalPillars.map((pillar) => (
                <article key={pillar.title} className="surface-card rounded-[1.9rem] p-6">
                  <h3 className="text-2xl font-black text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/72">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="cursos" className="section-shell py-16">
          <SectionHeading
            eyebrow="Cursos destacados"
            title="Capacitaciones intensivas con enfoque operativo y certificación"
            description="Programas pensados para desarrollar criterio, destreza y seguridad en el uso de equipos."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {programs.map((program, index) => (
              <article
                key={program.title}
                className="surface-card overflow-hidden rounded-[2rem]"
              >
                <div className="relative h-72">
                  <Image
                    src={courseImages[index] ?? courseImages[0]}
                    alt={program.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    Capacitación aplicada
                  </p>
                  <h3 className="mt-3 text-2xl font-black text-white">{program.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/72">{program.description}</p>

                  <ul className="mt-5 space-y-3">
                    {program.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm leading-7 text-white/72">
                        <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell py-16">
          <SectionHeading
            eyebrow="Capacitación en acción"
            title="Más contenido, más contexto y más realidad de campo"
            description="La home incorpora videos del sitio original pero organizados con una lectura mucho más clara."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {featuredVideos.map((video) => (
              <article
                key={video.title}
                className="surface-card overflow-hidden rounded-[2rem]"
              >
                <div className="aspect-video">
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-white">{video.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/72">{video.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="galeria" className="section-shell py-16">
          <SectionHeading
            eyebrow="Galería"
            title="Una galería real, no una maqueta vacía"
            description="Imágenes y videos reales de Fundación Sur para darle más cuerpo visual, más contexto y una sensación de actividad en campo."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {galleryMedia.map((item, index) => (
              <figure
                key={`${item.type}-${item.src}`}
                className={`surface-card relative overflow-hidden rounded-[1.8rem] ${
                  index === 0 ? "md:col-span-2 xl:col-span-2 h-[360px]" : "h-[260px]"
                }`}
              >
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                ) : (
                  <video
                    src={item.src}
                    className="h-full w-full object-cover"
                    controls
                    preload="metadata"
                    playsInline
                  >
                    Tu navegador no soporta videos HTML5.
                  </video>
                )}
              </figure>
            ))}
          </div>
        </section>

        <section id="articulos" className="section-shell py-16">
          <SectionHeading
            eyebrow="Artículos"
            title="Novedades y contenido"
            description="Actividad reciente, materiales y bloques de contenido para que la home tenga continuidad real."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {newsItems.map((item) => (
              <article
                key={item.title}
                className="surface-card rounded-[2rem] p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  {formatDate(item.date)}
                </p>
                <h3 className="mt-4 text-2xl font-black text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/72">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell py-16">
          <div className="surface-card grid gap-8 rounded-[2.2rem] p-6 lg:grid-cols-[260px_1fr] lg:p-8">
            <div className="relative aspect-square overflow-hidden rounded-[1.7rem] border border-white/8 bg-black/20">
              <Image
                src="/images/people/miguel-angel-vargas.png"
                alt={institutionalCopy.directorName}
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-5">
              <div>
                <p className="section-label">Dirección académica</p>
                <h2 className="mt-4">{institutionalCopy.directorName}</h2>
              </div>

              <p className="max-w-3xl text-base leading-8 text-white/72">
                {institutionalCopy.directorText}
              </p>

              <p className="text-sm leading-7 text-white/72">
                Matrícula Nacional N° 016 “A”/17 - Expte. N° 0007/127808/2016. Ministerio de Justicia y Derechos Humanos / Dirección General de Inspecciones de Personas Jurídicas / Gobierno de la Provincia de Córdoba.
              </p>

              <div className="rounded-[1.5rem] border border-white/8 bg-white/5 p-5">
                <p className="text-sm leading-7 text-white/72">
                  Unidad Capacitadora Nacional Nro 27.508. Autorizado por el Ministerio de Industria de la Nación.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="section-shell py-16">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Contacto"
                title="Hablemos de la próxima capacitación"
                description="Si querés recibir información sobre cursos, programas para empresas o capacitaciones itinerantes, podés escribirnos directamente o dejar tu consulta."
              />

              <div className="grid gap-3 text-sm text-white/72">
                {contactInfo.phones.map((phone) => (
                  <p key={phone}>{phone}</p>
                ))}
                {contactInfo.emails.map((email) => (
                  <p key={email}>{email}</p>
                ))}
                <p>{contactInfo.address}</p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href={contactInfo.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-white/72 transition hover:text-white"
                >
                  Facebook
                </a>
                <a
                  href={contactInfo.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-white/72 transition hover:text-white"
                >
                  YouTube
                </a>
                <a
                  href={`https://wa.me/${contactInfo.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-white/72 transition hover:text-white"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
