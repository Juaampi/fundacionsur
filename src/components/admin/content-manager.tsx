"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import { LogOut, Pencil, Plus, Trash2, Upload } from "lucide-react";

import { formatDate } from "@/lib/utils";
import { categories } from "@/services/site-content";
import type { ClassContent, ContentStatus } from "@/types";

type AdminSession = {
  email: string;
  role: string;
};

type FormState = {
  id?: string;
  title: string;
  description: string;
  category: string;
  date: string;
  status: ContentStatus;
  existing_file_url: string;
  existing_file_path: string;
  existing_image_url: string;
  existing_image_path: string;
  file: File | null;
  image: File | null;
};

const defaultForm: FormState = {
  title: "",
  description: "",
  category: categories[0],
  date: new Date().toISOString().slice(0, 10),
  status: "draft",
  existing_file_url: "",
  existing_file_path: "",
  existing_image_url: "",
  existing_image_path: "",
  file: null,
  image: null,
};

type ContentManagerProps = {
  session: AdminSession;
};

export function ContentManager({ session }: ContentManagerProps) {
  const [items, setItems] = useState<ClassContent[]>([]);
  const [form, setForm] = useState<FormState>(defaultForm);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [configured, setConfigured] = useState(true);

  async function refreshItems() {
    const response = await fetch("/api/materials?scope=admin", {
      cache: "no-store",
    });
    const payload = (await response.json()) as { items?: ClassContent[] };

    if (response.ok && payload.items) {
      setItems(payload.items);
    }
  }

  useEffect(() => {
    async function loadItems() {
      try {
        const response = await fetch("/api/materials?scope=admin", {
          cache: "no-store",
        });
        const payload = (await response.json()) as {
          items?: ClassContent[];
          configured?: boolean;
        };

        setConfigured(payload.configured !== false);

        if (response.ok && payload.items) {
          setItems(payload.items);
        }
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "No se pudieron cargar contenidos.",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadItems();
  }, []);

  function updateFile(event: ChangeEvent<HTMLInputElement>, field: "file" | "image") {
    const selected = event.target.files?.[0] ?? null;
    setForm((current) => ({ ...current, [field]: selected }));
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);

    const formData = new FormData();
    formData.set("title", form.title);
    formData.set("description", form.description);
    formData.set("category", form.category);
    formData.set("date", form.date);
    formData.set("status", form.status);
    formData.set("existing_file_url", form.existing_file_url);
    formData.set("existing_file_path", form.existing_file_path);
    formData.set("existing_image_url", form.existing_image_url);
    formData.set("existing_image_path", form.existing_image_path);

    if (form.file) {
      formData.set("file", form.file);
    }

    if (form.image) {
      formData.set("image", form.image);
    }

    const response = await fetch(
      form.id ? `/api/materials/${form.id}` : "/api/materials",
      {
        method: form.id ? "PUT" : "POST",
        body: formData,
      },
    );

    const payload = (await response.json()) as { error?: string };
    setSaving(false);

    if (!response.ok) {
      setMessage(payload.error ?? "No se pudo guardar el contenido.");
      return;
    }

    setMessage(form.id ? "Contenido actualizado." : "Contenido creado.");
    setForm(defaultForm);
    await refreshItems();
  }

  async function handleDelete(item: ClassContent) {
    const confirmDelete = window.confirm(`¿Eliminar "${item.title}"?`);
    if (!confirmDelete) return;

    const response = await fetch(`/api/materials/${item.id}`, {
      method: "DELETE",
    });

    const payload = (await response.json()) as { error?: string };

    if (!response.ok) {
      setMessage(payload.error ?? "No se pudo eliminar el contenido.");
      return;
    }

    setMessage("Contenido eliminado.");
    await refreshItems();
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <div className="space-y-8">
      <div className="surface-card flex flex-col gap-4 rounded-[2rem] p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Panel administrador
          </p>
          <h1 className="mt-2 font-display text-4xl font-black text-white">
            Gestión de materiales
          </h1>
          <p className="mt-2 text-sm text-white/72">
            Sesión iniciada como {session.email}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[var(--color-accent)]"
        >
          <LogOut className="h-4 w-4" />
          Cerrar sesión
        </button>
      </div>

      {!configured ? (
        <div className="surface-card rounded-[2rem] border border-dashed border-[var(--color-accent)]/35 p-8 text-sm leading-7 text-white/72">
          Configurá `DATABASE_URL`, `CLOUDINARY_CLOUD_NAME`,
          `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `ADMIN_EMAIL`,
          `ADMIN_PASSWORD` y `AUTH_SECRET`.
        </div>
      ) : (
        <div className="grid gap-8 xl:grid-cols-[0.95fr_1.25fr]">
          <form
            onSubmit={handleSave}
            className="surface-card grid gap-4 rounded-[2rem] p-6"
          >
            <div className="flex items-center gap-3">
              <Plus className="h-5 w-5 text-[var(--color-accent)]" />
              <h2 className="text-xl font-semibold text-white">
                {form.id ? "Editar contenido" : "Nuevo contenido"}
              </h2>
            </div>
            <input
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({ ...current, title: event.target.value }))
              }
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[var(--color-accent)]"
              placeholder="Título"
              required
            />
            <textarea
              value={form.description}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[var(--color-accent)]"
              placeholder="Descripción"
              rows={5}
              required
            />
            <div className="grid gap-4 md:grid-cols-2">
              <select
                value={form.category}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    category: event.target.value,
                  }))
                }
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[var(--color-accent)]"
              >
                {categories.map((category) => (
                  <option key={category} value={category} className="bg-[var(--color-panel)] text-white">
                    {category}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={form.date}
                onChange={(event) =>
                  setForm((current) => ({ ...current, date: event.target.value }))
                }
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[var(--color-accent)]"
                required
              />
            </div>
            <select
              value={form.status}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  status: event.target.value as ContentStatus,
                }))
              }
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[var(--color-accent)]"
            >
              <option value="draft" className="bg-[var(--color-panel)] text-white">Borrador</option>
              <option value="published" className="bg-[var(--color-panel)] text-white">Publicado</option>
            </select>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 rounded-2xl border border-dashed border-white/12 bg-white/4 px-4 py-4">
                <span className="text-sm font-semibold text-white">
                  Archivo principal
                </span>
                <input
                  type="file"
                  onChange={(event) => updateFile(event, "file")}
                  className="text-sm text-white/72 file:mr-4 file:rounded-full file:border-0 file:bg-[var(--color-accent)] file:px-4 file:py-2 file:font-semibold file:text-slate-950"
                />
                {form.existing_file_url ? (
                  <span className="text-xs text-white/55">
                    Ya hay un archivo cargado.
                  </span>
                ) : null}
              </label>
              <label className="grid gap-2 rounded-2xl border border-dashed border-white/12 bg-white/4 px-4 py-4">
                <span className="text-sm font-semibold text-white">
                  Imagen opcional
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => updateFile(event, "image")}
                  className="text-sm text-white/72 file:mr-4 file:rounded-full file:border-0 file:bg-[var(--color-accent)] file:px-4 file:py-2 file:font-semibold file:text-slate-950"
                />
                {form.existing_image_url ? (
                  <span className="text-xs text-white/55">
                    Ya hay una imagen cargada.
                  </span>
                ) : null}
              </label>
            </div>
            {message ? (
              <p className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/72">
                {message}
              </p>
            ) : null}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving || (!form.file && !form.existing_file_url)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-slate-950 transition disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Upload className="h-4 w-4" />
                {saving ? "Guardando..." : form.id ? "Actualizar" : "Publicar"}
              </button>
              <button
                type="button"
                onClick={() => setForm(defaultForm)}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
              >
                Limpiar
              </button>
            </div>
          </form>

          <section className="surface-card rounded-[2rem] p-6">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-white">
                Contenidos cargados
              </h2>
              <p className="text-sm text-white/72">
                Publicados y borradores listos para editar.
              </p>
            </div>
            {loading ? (
              <p className="text-sm text-white/72">Cargando contenidos...</p>
            ) : (
              <div className="grid gap-4">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-[1.5rem] border border-white/8 bg-white/4 p-5"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-full bg-white/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                            {item.category}
                          </span>
                          <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/50">
                            {item.status === "published" ? "Publicado" : "Borrador"}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-7 text-white/72">
                          {item.description}
                        </p>
                        <p className="text-xs text-white/50">
                          Fecha: {formatDate(item.date)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setForm({
                              id: item.id,
                              title: item.title,
                              description: item.description,
                              category: item.category,
                              date: item.date,
                              status: item.status,
                              existing_file_url: item.file_url,
                              existing_file_path: item.file_path ?? "",
                              existing_image_url: item.image_url ?? "",
                              existing_image_path: item.image_path ?? "",
                              file: null,
                              image: null,
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-2 text-sm font-semibold text-white"
                        >
                          <Pencil className="h-4 w-4" />
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(item)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#7f1d1d] px-4 py-2 text-sm font-semibold text-white"
                        >
                          <Trash2 className="h-4 w-4" />
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
                {!items.length ? (
                  <p className="text-sm text-white/72">
                    Todavía no hay contenidos creados.
                  </p>
                ) : null}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
