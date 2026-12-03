import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertyBrowser } from "@/components/property-browser";
import { properties } from "@/data/properties";
import { site, siteUrl, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { FaqSection } from "@/components/faq-section";
import { buildPropertyFaqs } from "@/lib/faq";

const forSale = properties.filter((p) => p.purpose === "Venda");
const forRent = properties.filter((p) => p.purpose === "Aluguel");
const allFaqs = [...buildPropertyFaqs(forSale, "Venda"), ...buildPropertyFaqs(forRent, "Aluguel")];

export const metadata: Metadata = {
  title: "Todos os Imóveis",
  description: `Busque entre ${properties.length} imóveis à venda e para alugar da Grupo Alves Imóveis por região, metragem, venda ou aluguel.`,
  alternates: { canonical: "/todos-os-imoveis" },
};

const listJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: properties.map((property, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${siteUrl}/imoveis/${property.id}`,
    name: property.title,
  })),
};

function parsePurpose(value?: string): "Todos" | "Venda" | "Aluguel" {
  return value === "Venda" || value === "Aluguel" ? value : "Todos";
}

function parseNumber(value?: string) {
  const parsed = Number(value);
  return value && Number.isFinite(parsed) ? parsed : undefined;
}

type SearchParams = Promise<{
  finalidade?: string;
  regiao?: string;
  metragemMin?: string;
  metragemMax?: string;
}>;

async function FilteredProperties({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const initialNeighborhood = properties.some((property) => property.neighborhood === params.regiao)
    ? params.regiao
    : undefined;

  return (
    <PropertyBrowser
      properties={properties}
      showPurposeFilter
      initial={{
        purpose: parsePurpose(params.finalidade),
        neighborhood: initialNeighborhood,
        areaMin: parseNumber(params.metragemMin),
        areaMax: parseNumber(params.metragemMax),
      }}
    />
  );
}

export default function TodosOsImoveisPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />

      <section className="bg-navy-950 py-16 text-center text-cream md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            Grupo Alves Imóveis
          </p>
          <h1 className="font-serif-display text-3xl md:text-5xl">
            Todos os <span className="gold-gradient-text">imóveis</span>
          </h1>
          <p className="mt-5 text-cream/70">
            Busque entre todos os imóveis à venda e para alugar por região, metragem e
            finalidade.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <Suspense fallback={<PropertyBrowser properties={properties} showPurposeFilter />}>
          <FilteredProperties searchParams={searchParams} />
        </Suspense>
      </section>

      <FaqSection title="Perguntas frequentes" faqs={allFaqs} />

      <section className="bg-navy-950 py-16 text-center text-cream">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif-display text-2xl md:text-3xl">
            Não encontrou o que procurava?
          </h2>
          <p className="mt-3 text-cream/70">
            Conte pra gente o que você precisa e um de nossos corretores te ajuda a encontrar o
            imóvel ideal.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton
              href={whatsappLink("Olá! Vim pela página de todos os imóveis do site da Grupo Alves Imóveis e gostaria de ajuda para encontrar um imóvel.")}
              className="flex items-center gap-2 rounded-lg bg-[#25D366] px-8 py-3 text-sm font-semibold text-white transition hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </WhatsAppButton>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/30 px-8 py-3 text-sm font-semibold text-cream transition hover:border-gold-400 hover:text-gold-400"
            >
              <InstagramIcon className="h-4 w-4" />
              Ver Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
