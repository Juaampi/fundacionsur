"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Search } from "lucide-react";

import { formatDate } from "@/lib/utils";
import { categories, sampleMaterials } from "@/services/site-content";
import type { ClassContent } from "@/types";

type DownloadsListProps = {
  compact?: boolean;
};

export function DownloadsList({ compact = false }: DownloadsListProps) {
  const [items, setItems] = useState<ClassContent[]>(sampleMaterials);
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [configured, setConfigured] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);

      try {
        const response = await fetch("/api/materials", { cache: "no-store" });
        const payload = (await response.json()) as {
          items?: ClassContent[] | null;
          configured?: boolean;
        };

        if (!response.ok) {
          throw new Error("No se pudieron cargar los materiales.");
        }

        setConfigured(payload.configured !== false);

        if (payload.items) {
          setItems(payload.items);
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "No se pudieron cargar los materiales.",
        );
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === "Todas" || item.category === selectedCategory;
      const term = search.trim().toLowerCase();
      const matchesSearch =
        !term ||
        item.title.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [items, search, selectedCategory]);

  const visibleItems = compact ? filteredItems.slice(0, 3) : filteredItems;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {["Todas", ...categories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedCategory === category
                  ? "bg-[var(--color-accent)] text-slate-950"
                  : "border border-white/10 bg-white/5 text-[var(--color-muted)] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3">
          <Search className="h-4 w-4 text-[var(--color-muted)]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar material"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
          />
        </label>
      </div>

      {!configured ? (
        <p className="rounded-2xl border border-dashed border-[var(--color-accent)]/30 bg-[var(--color-accent)]/8 px-4 py-3 text-sm text-[var(--color-muted)]">
          Neon no está configurado todavía. Se muestran materiales de ejemplo
          para la maqueta.
        </p>
      ) : null}

      {error ? (
        <p className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      ) : null}

      {loading ? (
        <div className="grid gap-4">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-[1.75rem] bg-white/8"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-4">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="rounded-[1.75rem] border border-white/8 bg-[rgba(255,255,255,0.04)] p-6 shadow-[0_25px_45px_rgba(0,0,0,0.18)]"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    {item.category}
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="max-w-3xl text-sm leading-7 text-[var(--color-muted)]">
                    {item.description}
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">
                    Fecha: {formatDate(item.date)}
                  </p>
                </div>
                <a
                  href={item.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4" />
                  Descargar archivo
                </a>
              </div>
            </article>
          ))}
          {!visibleItems.length ? (
            <div className="rounded-[1.75rem] border border-dashed border-white/10 bg-white/4 px-6 py-10 text-center text-[var(--color-muted)]">
              No hay materiales publicados para esa búsqueda.
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
