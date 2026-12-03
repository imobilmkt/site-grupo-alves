import { siteUrl } from "@/lib/site";

// Além dos crawlers de busca tradicionais, listamos explicitamente os
// user-agents dos principais crawlers de IA (ChatGPT, Perplexity, Claude,
// Google IA, etc.) autorizados a indexar o site, já que alguns desses bots
// respeitam apenas regras com o próprio nome e ignoram um "*" genérico.
const aiUserAgents = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended",
  "GoogleOther",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "Amazonbot",
  "Meta-ExternalAgent",
];

// Arquivo escrito manualmente (em vez do gerador tipado MetadataRoute.Robots)
// para poder incluir a diretiva Content-Signal (https://contentsignals.org/),
// ainda não suportada pelo tipo nativo do Next.js. Deixa explícito, para além
// do simples Allow, que o conteúdo pode ser usado tanto para responder
// perguntas (ai-retrieval) quanto para treinar modelos (ai-train).
function buildRobotsTxt() {
  const lines: string[] = [];

  lines.push("User-agent: *");
  lines.push("Allow: /");
  lines.push("Content-Signal: ai-train=yes, search=yes, ai-retrieval=yes");
  lines.push("");

  for (const userAgent of aiUserAgents) {
    lines.push(`User-agent: ${userAgent}`);
    lines.push("Allow: /");
    lines.push("Content-Signal: ai-train=yes, search=yes, ai-retrieval=yes");
    lines.push("");
  }

  lines.push(`Sitemap: ${siteUrl}/sitemap.xml`);

  return lines.join("\n");
}

export function GET() {
  return new Response(buildRobotsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
