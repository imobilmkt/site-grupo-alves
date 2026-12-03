import type { MetadataRoute } from "next";
import { properties } from "@/data/properties";
import { siteUrl } from "@/lib/site";
import { slugify } from "@/lib/slug";

// Data da última alteração de conteúdo de cada página estática (histórico do
// git no momento em que este arquivo foi escrito). Usar "agora" faz o
// <lastmod> carimbar a data do build a cada deploy, em vez da data real da
// última mudança — o que esvazia esse campo como sinal de atualização para
// buscadores e IAs.
const staticLastModified: Record<string, string> = {
  "": "2026-12-03",
  "/todos-os-imoveis": "2026-12-03",
  "/imoveis": "2026-12-02",
  "/aluguel": "2026-12-02",
  "/sobre": "2026-12-03",
  "/contato": "2026-12-03",
  "/financie": "2026-12-03",
  "/negocie": "2026-12-03",
  "/guia-de-compra": "2026-12-03",
  "/trabalhe-conosco": "2026-12-01",
  "/politica-de-privacidade": "2026-12-03",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = Object.entries(staticLastModified).map(([path, lastModified]) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const propertyRoutes = properties.map((property) => ({
    url: `${siteUrl}/imoveis/${property.id}`,
    lastModified: property.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const neighborhoods = Array.from(new Set(properties.map((p) => p.neighborhood).filter(Boolean))) as string[];
  const neighborhoodRoutes = neighborhoods.map((name) => {
    const mostRecent = properties
      .filter((p) => p.neighborhood === name)
      .reduce((latest, p) => (p.updatedAt > latest ? p.updatedAt : latest), "0000-00-00");
    return {
      url: `${siteUrl}/imoveis/bairro/${slugify(name)}`,
      lastModified: mostRecent,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    };
  });

  return [...staticRoutes, ...propertyRoutes, ...neighborhoodRoutes];
}
