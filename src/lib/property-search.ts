export const AREA_OPTIONS = [
  { value: "todos", label: "Qualquer metragem", min: 0, max: Infinity },
  { value: "ate-60", label: "Até 60 m²", min: 0, max: 60 },
  { value: "60-100", label: "60 a 100 m²", min: 60, max: 100 },
  { value: "100-150", label: "100 a 150 m²", min: 100, max: 150 },
  { value: "150-250", label: "150 a 250 m²", min: 150, max: 250 },
  { value: "acima-250", label: "Acima de 250 m²", min: 250, max: Infinity },
] as const;

export type AreaOptionValue = (typeof AREA_OPTIONS)[number]["value"];

export function isAreaOptionValue(value: string | undefined): value is AreaOptionValue {
  return AREA_OPTIONS.some((option) => option.value === value);
}

export function getAreaOption(value: string | undefined) {
  return AREA_OPTIONS.find((option) => option.value === value) ?? AREA_OPTIONS[0];
}

export const SEARCH_PURPOSE_OPTIONS = ["Todos", "Venda", "Aluguel"] as const;
