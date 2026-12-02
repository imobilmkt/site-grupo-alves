"use client";

import { useMemo, useState } from "react";
import { PropertyCard } from "@/components/property-card";
import type { Property } from "@/data/properties";
import { AREA_OPTIONS, getAreaOption, type AreaOptionValue } from "@/lib/property-search";

const PURPOSE_OPTIONS = ["Todos", "Venda", "Aluguel"] as const;
const TYPE_OPTIONS = ["Todos", "Casa", "Apartamento", "Lote/Terreno"] as const;
const NEIGHBORHOOD_ALL = "Todos";

export function PropertyFilters({
  properties,
  showPurposeFilter = true,
  initialPurpose = "Todos",
  initialType = "Todos",
  initialNeighborhood = NEIGHBORHOOD_ALL,
  initialArea = "todos",
}: {
  properties: Property[];
  showPurposeFilter?: boolean;
  initialPurpose?: (typeof PURPOSE_OPTIONS)[number];
  initialType?: (typeof TYPE_OPTIONS)[number];
  initialNeighborhood?: string;
  initialArea?: AreaOptionValue;
}) {
  const [purpose, setPurpose] = useState<(typeof PURPOSE_OPTIONS)[number]>(initialPurpose);
  const [type, setType] = useState<(typeof TYPE_OPTIONS)[number]>(initialType);
  const [neighborhood, setNeighborhood] = useState(initialNeighborhood);
  const [area, setArea] = useState<AreaOptionValue>(initialArea);

  const neighborhoods = useMemo(
    () =>
      Array.from(new Set(properties.map((property) => property.neighborhood).filter(Boolean))).sort(
        (a, b) => a!.localeCompare(b!, "pt-BR")
      ) as string[],
    [properties]
  );

  const filtered = useMemo(() => {
    const areaOption = getAreaOption(area);
    return properties.filter((property) => {
      if (showPurposeFilter && purpose !== "Todos" && property.purpose !== purpose) return false;
      if (type !== "Todos" && property.type !== type) return false;
      if (neighborhood !== NEIGHBORHOOD_ALL && property.neighborhood !== neighborhood) return false;
      if (area !== "todos") {
        if (property.areaM2 == null) return false;
        if (property.areaM2 < areaOption.min || property.areaM2 > areaOption.max) return false;
      }
      return true;
    });
  }, [properties, purpose, type, neighborhood, area, showPurposeFilter]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        <select
          value={neighborhood}
          onChange={(event) => setNeighborhood(event.target.value)}
          aria-label="Filtrar por região"
          className="rounded-full border border-black/10 bg-cream px-4 py-2 text-sm font-medium text-navy-800/80 transition hover:border-gold-500 focus:border-gold-500 focus:outline-none"
        >
          <option value={NEIGHBORHOOD_ALL}>Todas as regiões</option>
          {neighborhoods.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <select
          value={area}
          onChange={(event) => setArea(event.target.value as AreaOptionValue)}
          aria-label="Filtrar por metragem"
          className="rounded-full border border-black/10 bg-cream px-4 py-2 text-sm font-medium text-navy-800/80 transition hover:border-gold-500 focus:border-gold-500 focus:outline-none"
        >
          {AREA_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {showPurposeFilter ? (
          <div className="flex flex-wrap gap-2">
            {PURPOSE_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setPurpose(option)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  purpose === option
                    ? "bg-navy-900 text-gold-400"
                    : "bg-cream text-navy-800/80 hover:bg-navy-900/10"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <div />
        )}

        <div className="flex flex-wrap gap-2">
          {TYPE_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setType(option)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                type === option
                  ? "border-gold-500 text-gold-600"
                  : "border-black/10 text-navy-800/70 hover:border-gold-500 hover:text-gold-600"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl bg-cream px-6 py-10 text-center text-navy-800/70">
          Nenhum imóvel encontrado com esses filtros. Fale com a gente pelo WhatsApp que ajudamos
          a encontrar a opção ideal.
        </p>
      ) : (
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
