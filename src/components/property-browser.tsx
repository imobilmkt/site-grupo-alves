"use client";

import { useMemo, useState } from "react";
import { PropertyCard } from "@/components/property-card";
import type { Property } from "@/data/properties";

const PURPOSE_OPTIONS = ["Todos", "Venda", "Aluguel"] as const;
const TYPE_OPTIONS = ["Casa", "Apartamento", "Lote/Terreno"] as const;
const BEDROOM_OPTIONS = [1, 2, 3, 4] as const;

type PurposeOption = (typeof PURPOSE_OPTIONS)[number];

export type PropertyBrowserInitial = {
  purpose?: PurposeOption;
  neighborhood?: string;
  areaMin?: number;
  areaMax?: number;
};

function FilterIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PropertyBrowser({
  properties,
  showPurposeFilter = true,
  initial,
}: {
  properties: Property[];
  showPurposeFilter?: boolean;
  initial?: PropertyBrowserInitial;
}) {
  const [purpose, setPurpose] = useState<PurposeOption>(initial?.purpose ?? "Todos");
  const [types, setTypes] = useState<Set<string>>(new Set());
  const [neighborhoods, setNeighborhoods] = useState<Set<string>>(
    new Set(initial?.neighborhood ? [initial.neighborhood] : [])
  );
  const [minBedrooms, setMinBedrooms] = useState<number | null>(null);
  const [areaMin, setAreaMin] = useState(initial?.areaMin != null ? String(initial.areaMin) : "");
  const [areaMax, setAreaMax] = useState(initial?.areaMax != null ? String(initial.areaMax) : "");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const purposeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const property of properties) {
      counts.set(property.purpose, (counts.get(property.purpose) ?? 0) + 1);
    }
    return counts;
  }, [properties]);

  const typeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const property of properties) {
      counts.set(property.type, (counts.get(property.type) ?? 0) + 1);
    }
    return counts;
  }, [properties]);

  const neighborhoodCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const property of properties) {
      if (!property.neighborhood) continue;
      counts.set(property.neighborhood, (counts.get(property.neighborhood) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [properties]);

  function toggleInSet(set: Set<string>, setState: (next: Set<string>) => void, value: string) {
    const next = new Set(set);
    if (next.has(value)) {
      next.delete(value);
    } else {
      next.add(value);
    }
    setState(next);
  }

  function clearFilters() {
    setPurpose("Todos");
    setTypes(new Set());
    setNeighborhoods(new Set());
    setMinBedrooms(null);
    setAreaMin("");
    setAreaMax("");
    setPriceMin("");
    setPriceMax("");
  }

  const filtered = useMemo(() => {
    const areaMinValue = areaMin ? Number(areaMin) : null;
    const areaMaxValue = areaMax ? Number(areaMax) : null;
    const priceMinValue = priceMin ? Number(priceMin) : null;
    const priceMaxValue = priceMax ? Number(priceMax) : null;

    return properties.filter((property) => {
      if (showPurposeFilter && purpose !== "Todos" && property.purpose !== purpose) return false;
      if (types.size > 0 && !types.has(property.type)) return false;
      if (neighborhoods.size > 0 && !(property.neighborhood && neighborhoods.has(property.neighborhood))) {
        return false;
      }
      if (minBedrooms && (!property.bedrooms || property.bedrooms < minBedrooms)) return false;
      if (areaMinValue != null && (property.areaM2 == null || property.areaM2 < areaMinValue)) return false;
      if (areaMaxValue != null && (property.areaM2 == null || property.areaM2 > areaMaxValue)) return false;
      if (priceMinValue != null && property.price < priceMinValue) return false;
      if (priceMaxValue != null && property.price > priceMaxValue) return false;
      return true;
    });
  }, [properties, showPurposeFilter, purpose, types, neighborhoods, minBedrooms, areaMin, areaMax, priceMin, priceMax]);

  const groups = useMemo(() => {
    const map = new Map<string, Property[]>();
    for (const property of filtered) {
      const key = property.neighborhood ?? property.location;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(property);
    }
    return Array.from(map.entries()).sort((a, b) => b[1].length - a[1].length);
  }, [filtered]);

  const checkboxClass =
    "h-4 w-4 rounded border-black/20 text-gold-600 focus:ring-gold-500 focus:ring-offset-0";
  const rangeInputClass =
    "w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm text-navy-900 focus:border-gold-500 focus:outline-none";

  return (
    <div>
      <button
        type="button"
        onClick={() => setMobileFiltersOpen((v) => !v)}
        className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-navy-900 lg:hidden"
      >
        <FilterIcon />
        {mobileFiltersOpen ? "Ocultar filtros" : "Filtros"}
      </button>

      <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-10">
        <aside className={`${mobileFiltersOpen ? "block" : "hidden"} mb-8 h-fit rounded-2xl bg-cream p-6 lg:sticky lg:top-24 lg:block lg:mb-0 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto`}>
          <div className="flex items-center justify-between">
            <h2 className="font-serif-display text-lg text-navy-900">Filtros</h2>
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-semibold text-navy-800/60 underline-offset-2 hover:text-gold-600 hover:underline"
            >
              Limpar
            </button>
          </div>

          {showPurposeFilter && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">Finalidade</h3>
              <div className="mt-3 space-y-2">
                {PURPOSE_OPTIONS.map((option) => (
                  <label key={option} className="flex cursor-pointer items-center gap-2 text-sm text-navy-800/85">
                    <input
                      type="radio"
                      name="purpose"
                      checked={purpose === option}
                      onChange={() => setPurpose(option)}
                      className="h-4 w-4 border-black/20 text-gold-600 focus:ring-gold-500"
                    />
                    {option}
                    {option !== "Todos" && (
                      <span className="text-navy-800/50">({purposeCounts.get(option) ?? 0})</span>
                    )}
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">Tipo do imóvel</h3>
            <div className="mt-3 space-y-2">
              {TYPE_OPTIONS.filter((option) => (typeCounts.get(option) ?? 0) > 0).map((option) => (
                <label key={option} className="flex cursor-pointer items-center gap-2 text-sm text-navy-800/85">
                  <input
                    type="checkbox"
                    checked={types.has(option)}
                    onChange={() => toggleInSet(types, setTypes, option)}
                    className={checkboxClass}
                  />
                  {option}
                  <span className="text-navy-800/50">({typeCounts.get(option) ?? 0})</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">Bairro</h3>
            <div className="mt-3 space-y-2">
              {neighborhoodCounts.map(([option, count]) => (
                <label key={option} className="flex cursor-pointer items-center gap-2 text-sm text-navy-800/85">
                  <input
                    type="checkbox"
                    checked={neighborhoods.has(option)}
                    onChange={() => toggleInSet(neighborhoods, setNeighborhoods, option)}
                    className={checkboxClass}
                  />
                  {option}
                  <span className="text-navy-800/50">({count})</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">Quartos</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {BEDROOM_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMinBedrooms(minBedrooms === option ? null : option)}
                  className={`h-9 w-11 rounded-full border text-sm font-medium transition ${
                    minBedrooms === option
                      ? "border-gold-500 bg-navy-900 text-gold-400"
                      : "border-black/10 text-navy-800/70 hover:border-gold-500 hover:text-gold-600"
                  }`}
                >
                  {option}+
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">Metragem (m²)</h3>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="number"
                min={0}
                placeholder="De"
                value={areaMin}
                onChange={(event) => setAreaMin(event.target.value)}
                className={rangeInputClass}
              />
              <span className="text-navy-800/40">–</span>
              <input
                type="number"
                min={0}
                placeholder="Até"
                value={areaMax}
                onChange={(event) => setAreaMax(event.target.value)}
                className={rangeInputClass}
              />
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-navy-800/60">Valor (R$)</h3>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="number"
                min={0}
                placeholder="De"
                value={priceMin}
                onChange={(event) => setPriceMin(event.target.value)}
                className={rangeInputClass}
              />
              <span className="text-navy-800/40">–</span>
              <input
                type="number"
                min={0}
                placeholder="Até"
                value={priceMax}
                onChange={(event) => setPriceMax(event.target.value)}
                className={rangeInputClass}
              />
            </div>
          </div>
        </aside>

        <div>
          <p className="mb-6 text-sm text-navy-800/60">
            {filtered.length} {filtered.length === 1 ? "imóvel encontrado" : "imóveis encontrados"}
          </p>

          {filtered.length === 0 ? (
            <p className="rounded-xl bg-cream px-6 py-10 text-center text-navy-800/70">
              Nenhum imóvel encontrado com esses filtros. Fale com a gente pelo WhatsApp que ajudamos
              a encontrar a opção ideal.
            </p>
          ) : (
            <div className="space-y-14">
              {groups.map(([neighborhood, items]) => (
                <div key={neighborhood}>
                  <h2 className="mb-6 font-serif-display text-xl text-navy-900">
                    {neighborhood}{" "}
                    <span className="text-sm font-sans font-normal text-navy-800/50">
                      ({items.length} {items.length === 1 ? "imóvel" : "imóveis"})
                    </span>
                  </h2>
                  <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
                    {items.map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
