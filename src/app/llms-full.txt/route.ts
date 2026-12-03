import { formatPrice, getPropertySummary, properties } from "@/data/properties";
import { site, siteUrl } from "@/lib/site";
import { buildPropertyFaqs } from "@/lib/faq";

// Companheiro do /llms.txt, seguindo a mesma convenção (https://llmstxt.org):
// enquanto o llms.txt é um resumo enxuto, este arquivo traz o conteúdo
// completo — descrição, todos os destaques e todas as fotos de cada imóvel —
// para IAs que fazem recuperação mais profunda. Gerado a partir dos mesmos
// dados usados nas páginas do site, então nunca fica desatualizado.
function buildLlmsFullTxt() {
  const lines: string[] = [];

  lines.push(`# ${site.name} — conteúdo completo`);
  lines.push("");
  lines.push(
    `> Imobiliária em Recife - PE (${site.creci}, CNPJ ${site.cnpj}). Compra, venda e aluguel de casas, apartamentos e terrenos em Recife e região.`
  );
  lines.push("");
  lines.push(`- Site: ${siteUrl}`);
  lines.push(`- Telefone/WhatsApp: ${site.phoneDisplay}`);
  lines.push(`- E-mail: ${site.email}`);
  lines.push(`- Endereço: ${site.address.line1}, ${site.address.line2}`);
  lines.push(`- Instagram: ${site.social.instagram}`);
  lines.push(`- Facebook: ${site.social.facebook}`);
  lines.push("");
  lines.push("## Imóveis — ficha completa");
  lines.push("");

  for (const property of properties) {
    lines.push(`### ${property.title}`);
    lines.push("");
    lines.push(`- URL: ${siteUrl}/imoveis/${property.id}`);
    lines.push(`- Referência: ${property.reference}`);
    lines.push(`- Finalidade: ${property.purpose === "Aluguel" ? "Aluguel" : "Venda"}`);
    lines.push(`- Tipo: ${property.type}`);
    lines.push(`- Localização: ${property.address ?? property.location}`);
    if (property.neighborhood) lines.push(`- Bairro: ${property.neighborhood}`);
    lines.push(
      `- Valor: ${property.priceLabel ? `${property.priceLabel} ` : ""}${formatPrice(property.price, property.purpose)}`
    );
    if (property.priceNote) lines.push(`- Observação sobre o valor: ${property.priceNote}`);
    lines.push(`- Resumo: ${getPropertySummary(property)}`);
    lines.push(`- Última atualização: ${property.updatedAt}`);
    if (property.highlights.length > 0) {
      lines.push("- Destaques:");
      for (const highlight of property.highlights) {
        lines.push(`  - ${highlight}`);
      }
    }
    const images = property.images && property.images.length > 0 ? property.images : [property.image];
    lines.push(`- Fotos (${images.length}):`);
    for (const image of images) {
      lines.push(`  - ${siteUrl}${image}`);
    }
    lines.push("");
  }

  lines.push("## Perguntas frequentes");
  lines.push("");

  const forSale = properties.filter((p) => p.purpose === "Venda");
  const forRent = properties.filter((p) => p.purpose === "Aluguel");

  for (const faq of [...buildPropertyFaqs(forSale, "Venda"), ...buildPropertyFaqs(forRent, "Aluguel")]) {
    lines.push(`**${faq.question}**`);
    lines.push(faq.answer);
    lines.push("");
  }

  lines.push("## Outras páginas");
  lines.push("");
  lines.push(`- [Todos os imóveis (busca por região, metragem, venda ou aluguel)](${siteUrl}/todos-os-imoveis)`);
  lines.push(`- [Imóveis à venda](${siteUrl}/imoveis)`);
  lines.push(`- [Imóveis para alugar](${siteUrl}/aluguel)`);
  lines.push(`- [Sobre a Grupo Alves Imóveis](${siteUrl}/sobre)`);
  lines.push(`- [Financiamento](${siteUrl}/financie)`);
  lines.push(`- [Guia de compra: ITBI, escritura e registro de imóveis](${siteUrl}/guia-de-compra)`);
  lines.push(`- [Negociar/anunciar um imóvel](${siteUrl}/negocie)`);
  lines.push(`- [Trabalhe conosco](${siteUrl}/trabalhe-conosco)`);
  lines.push(`- [Contato](${siteUrl}/contato)`);
  lines.push(`- [Política de Privacidade](${siteUrl}/politica-de-privacidade)`);

  return lines.join("\n");
}

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
