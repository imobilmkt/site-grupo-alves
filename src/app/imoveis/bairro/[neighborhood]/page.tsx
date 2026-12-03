import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PropertyBrowser } from "@/components/property-browser";
import { FaqSection } from "@/components/faq-section";
import { buildPropertyFaqs } from "@/lib/faq";
import { formatPrice, properties } from "@/data/properties";
import { siteUrl, whatsappLink } from "@/lib/site";
import { slugify } from "@/lib/slug";
import { WhatsAppIcon } from "@/components/icons";
import { WhatsAppButton } from "@/components/whatsapp-button";

// Página própria e indexável por bairro (ex: /imoveis/bairro/boa-viagem), em
// vez do filtro por query string (?regiao=) usado em /todos-os-imoveis —
// query strings não geram título/H1 únicos nem URL própria para buscadores e
// IAs citarem para uma busca como "imóveis em Boa Viagem".
function uniqueNeighborhoods() {
  return Array.from(new Set(properties.map((p) => p.neighborhood).filter(Boolean))) as string[];
}

function findNeighborhoodBySlug(slug: string) {
  return uniqueNeighborhoods().find((name) => slugify(name) === slug);
}

export function generateStaticParams() {
  return uniqueNeighborhoods().map((name) => ({ neighborhood: slugify(name) }));
}

type PageProps = {
  params: Promise<{ neighborhood: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { neighborhood: slug } = await params;
  const name = findNeighborhoodBySlug(slug);
  if (!name) return {};

  const inNeighborhood = properties.filter((p) => p.neighborhood === name);
  const types = Array.from(new Set(inNeighborhood.map((p) => p.type.toLowerCase())));
  const prices = inNeighborhood.map((p) => p.price);
  const description = `${inNeighborhood.length} ${
    inNeighborhood.length === 1 ? "imóvel" : "imóveis"
  } à venda e para alugar em ${name}, Recife: ${types.join(", ")}, de ${formatPrice(
    Math.min(...prices),
    "Venda"
  )} a ${formatPrice(Math.max(...prices), "Venda")}.`;

  return {
    title: `Imóveis em ${name}`,
    description,
    alternates: { canonical: `/imoveis/bairro/${slug}` },
    openGraph: {
      title: `Imóveis em ${name} | Grupo Alves Imóveis`,
      description,
      url: `${siteUrl}/imoveis/bairro/${slug}`,
      images: [inNeighborhood[0]?.image ?? "/hero/boa-viagem.jpg"],
    },
  };
}

export default async function NeighborhoodPage({ params }: PageProps) {
  const { neighborhood: slug } = await params;
  const name = findNeighborhoodBySlug(slug);
  if (!name) notFound();

  const inNeighborhood = properties.filter((p) => p.neighborhood === name);
  const forSale = inNeighborhood.filter((p) => p.purpose === "Venda");
  const forRent = inNeighborhood.filter((p) => p.purpose === "Aluguel");
  const faqs = [...buildPropertyFaqs(forSale, "Venda"), ...buildPropertyFaqs(forRent, "Aluguel")];

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: inNeighborhood.map((property, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/imoveis/${property.id}`,
      name: property.title,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Todos os Imóveis", item: `${siteUrl}/todos-os-imoveis` },
      { "@type": "ListItem", position: 3, name: name, item: `${siteUrl}/imoveis/bairro/${slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-navy-950 py-16 text-center text-cream md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            Grupo Alves Imóveis
          </p>
          <h1 className="font-serif-display text-3xl md:text-5xl">
            Imóveis em <span className="gold-gradient-text">{name}</span>
          </h1>
          <p className="mt-5 text-cream/70">
            {inNeighborhood.length} {inNeighborhood.length === 1 ? "imóvel" : "imóveis"} à venda e
            para alugar em {name}, Recife — com ficha completa e fotos reais de cada um.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <PropertyBrowser properties={inNeighborhood} showPurposeFilter />
      </section>

      <FaqSection title={`Perguntas frequentes sobre imóveis em ${name}`} faqs={faqs} />

      <section className="bg-navy-950 py-16 text-center text-cream">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif-display text-2xl md:text-3xl">
            Não encontrou o que procurava em {name}?
          </h2>
          <p className="mt-3 text-cream/70">
            Conte pra gente o que você precisa e um de nossos corretores te ajuda a encontrar o
            imóvel ideal, em {name} ou em outro bairro.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton
              href={whatsappLink(
                `Olá! Vim pela página de imóveis em ${name} do site da Grupo Alves Imóveis e gostaria de ajuda para encontrar um imóvel.`
              )}
              className="flex items-center gap-2 rounded-lg bg-[#25D366] px-8 py-3 text-sm font-semibold text-white transition hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </>
  );
}
