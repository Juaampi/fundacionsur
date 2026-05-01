"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [configured, setConfigured] = useState(true);

  useEffect(() => {
    async function loadSessionConfig() {
      const response = await fetch("/api/auth/session", { cache: "no-store" });
      const payload = (await response.json()) as { configured: boolean };
      setConfigured(payload.configured);
    }

    void loadSessionConfig();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const payload = (await response.json()) as { error?: string };
    setLoading(false);

    if (!response.ok) {
      setMessage(payload.error ?? "No se pudo iniciar sesión.");
      return;
    }

    const next = searchParams.get("next") || "/admin";
    router.replace(next);
  }

  return (
    <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-[0_28px_60px_rgba(13,40,48,0.10)]">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
        Panel administrador
      </p>
      <h1 className="mt-3 font-serif-display text-4xl text-[var(--color-ink)]">
        Ingresar
      </h1>
      <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
        Acceso privado para gestionar contenidos con Neon y archivos en
        Cloudinary.
      </p>
      {!configured ? (
        <p className="mt-6 rounded-2xl bg-[var(--color-paper)] px-4 py-3 text-sm text-[var(--color-muted)]">
          Configurá las variables del administrador para habilitar el login.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[var(--color-accent)]"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Contraseña"
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[var(--color-accent)]"
            required
          />
          {message ? (
            <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {message}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition disabled:opacity-60"
          >
            {loading ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>
      )}
    </div>
  );
}
