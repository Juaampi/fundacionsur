"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Image from "next/image";

import { categories, sampleMaterials } from "@/services/site-content";
import type { ClassContent } from "@/types";

type DownloadsListProps = {
  compact?: boolean;
};

export function DownloadsList({ compact = false }: DownloadsListProps) {
  const [items] = useState<ClassContent[]>(sampleMaterials);
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [search, setSearch] = useState("");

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
      {!compact ? (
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
              placeholder="Buscar manual o especialidad"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
            />
          </label>
        </div>
      ) : null}

      <p className="rounded-2xl border border-dashed border-[var(--color-accent)]/30 bg-[var(--color-accent)]/8 px-4 py-3 text-sm text-[var(--color-muted)]">
        Por ahora la sección muestra las tapas de los manuales disponibles por especialidad.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleItems.map((item) => (
          <figure
            key={item.id}
            className="group overflow-hidden rounded-[1.75rem] border border-white/8 bg-[rgba(255,255,255,0.04)] shadow-[0_25px_45px_rgba(0,0,0,0.18)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={item.image_url || "/brand/fundacion-sur-15-anos-logo.png"}
                alt={`Tapa del manual ${item.title}`}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </figure>
        ))}
        {!visibleItems.length ? (
          <div className="rounded-[1.75rem] border border-dashed border-white/10 bg-white/4 px-6 py-10 text-center text-[var(--color-muted)]">
            No hay manuales publicados para esa búsqueda.
          </div>
        ) : null}
      </div>
    </div>
  );
}
