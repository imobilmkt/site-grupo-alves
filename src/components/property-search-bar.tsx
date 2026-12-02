"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AREA_OPTIONS, SEARCH_PURPOSE_OPTIONS, getAreaOption, type AreaOptionValue } from "@/lib/property-search";

const NEIGHBORHOOD_ALL = "Todos";

export function PropertySearchBar({ neighborhoods }: { neighborhoods: string[] }) {
  const router = useRouter();
  const [purpose, setPurpose] = useState<(typeof SEARCH_PURPOSE_OPTIONS)[number]>("Todos");
  const [neighborhood, setNeighborhood] = useState(NEIGHBORHOOD_ALL);
  const [area, setArea] = useState<AreaOptionValue>("todos");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (purpose !== "Todos") params.set("finalidade", purpose);
    if (neighborhood !== NEIGHBORHOOD_ALL) params.set("regiao", neighborhood);
    if (area !== "todos") {
      const option = getAreaOption(area);
      if (option.min > 0) params.set("metragemMin", String(option.min));
      if (Number.isFinite(option.max)) params.set("metragemMax", String(option.max));
    }
    const query = params.toString();
    router.push(`/todos-os-imoveis${query ? `?${query}` : ""}`);
  }

  const selectClass =
    "w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-sm font-medium text-navy-800/80 transition focus:border-gold-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-2xl bg-white p-5 shadow-xl shadow-black/5 ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
    >
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold text-navy-900">Finalidade</span>
        <select
          value={purpose}
          onChange={(event) => setPurpose(event.target.value as (typeof SEARCH_PURPOSE_OPTIONS)[number])}
          className={selectClass}
        >
          {SEARCH_PURPOSE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option === "Todos" ? "Comprar ou alugar" : option === "Venda" ? "Comprar" : "Alugar"}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold text-navy-900">Região</span>
        <select
          value={neighborhood}
          onChange={(event) => setNeighborhood(event.target.value)}
          className={selectClass}
        >
          <option value={NEIGHBORHOOD_ALL}>Todas as regiões</option>
          {neighborhoods.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold text-navy-900">Metragem</span>
        <select
          value={area}
          onChange={(event) => setArea(event.target.value as AreaOptionValue)}
          className={selectClass}
        >
          {AREA_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-gold-400 transition hover:bg-navy-800"
      >
        Buscar imóveis
      </button>
    </form>
  );
}
