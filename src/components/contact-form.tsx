 "use client";

import type { FormEvent } from "react";
import { useState } from "react";

import { contactInfo } from "@/services/site-content";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = encodeURIComponent(
      `Hola Fundación Sur, quiero hacer una consulta.%0A%0ANombre: ${name}%0AEmail: ${email}%0AMensaje: ${message}`,
    );

    window.open(
      `https://wa.me/${contactInfo.whatsapp}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-[2rem] border border-white/8 bg-[rgba(15,30,38,0.88)] p-6 shadow-[0_28px_60px_rgba(0,0,0,0.24)] backdrop-blur"
    >
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-white">
          Nombre
        </span>
        <input
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-[var(--color-accent)]"
          placeholder="Tu nombre"
        />
      </label>
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-white">
          Email
        </span>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-[var(--color-accent)]"
          placeholder="tu@email.com"
        />
      </label>
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-white">
          Mensaje
        </span>
        <textarea
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          rows={5}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-[var(--color-accent)]"
          placeholder="Contanos en qué podemos ayudarte"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
      >
        Enviar por WhatsApp
      </button>
    </form>
  );
}
