# GEO + SEO Audit — Grupo Alves Imóveis

**Site:** https://www.grupoalvesimoveis.com.br/
**Business type:** Local Service — Real Estate Agency (Imobiliária), Recife/PE, Brazil
**Date:** 2026-12-03
**Platform:** Next.js (App Router, SSR/ISR) on Vercel

---

## Composite GEO Score: 49/100 — Fair

| Category | Score | Weight | Weighted | Status |
|---|---|---|---|---|
| AI Citability & Visibility | 82/100 | 25% | 20.5 | Good |
| Brand Authority Signals | 5/100 | 20% | 1.0 | Critical |
| Content Quality & E-E-A-T | 31/100 | 20% | 6.2 | Poor |
| Technical Foundations | 80/100 | 15% | 12.0 | Good |
| Structured Data | 55/100 | 10% | 5.5 | Fair |
| Platform Optimization | 41/100 | 10% | 4.1 | Fair |
| **Composite** | | | **49.3 ≈ 49** | **Fair** |

**The headline finding:** this site has an unusually strong *technical* AI-readiness foundation for a small regional brokerage — full SSR, a deliberate allowlist for every major AI crawler (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.), a genuinely good `llms.txt` with an embedded FAQ, and solid `RealEstateListing`/`Offer` JSON-LD on every property page. But the score is dragged down hard by one thing: **the business is almost invisible outside its own website** — no Google Business Profile, no listing on ZAP Imóveis/VivaReal/Imovelweb, no reviews, no named brokers, zero third-party corroboration anywhere. For a trust-driven, local-intent category like real estate, that single gap (Brand Authority, weighted 20%, scored 5/100) is the biggest lever available.

---

## Category Summaries

### 1. AI Citability & Visibility — 82/100 (Good)
- **Crawler access: 100/100.** `robots.txt` explicitly allows every major AI crawler by name (GPTBot, ChatGPT-User, OAI-SearchBot, PerplexityBot, Perplexity-User, ClaudeBot, Claude-Web, anthropic-ai, Google-Extended, GoogleOther, Applebot-Extended, Bytespider, CCBot, Amazonbot, Meta-ExternalAgent) with no disallows — rare for a business this size.
- **llms.txt: 85/100.** Live, spec-compliant, with a genuinely useful 17-Q&A FAQ section matching real buyer questions. Missing only an `llms-full.txt` companion.
- **Citability: 78/100.** Property meta descriptions and llms.txt FAQ answers are highly quotable (numeric, self-contained). Weakest spots: `/sobre` boilerplate (29/100) and thin 1-2 sentence property description prose.
- Gap: the llms.txt FAQ content **only exists in llms.txt** — it isn't mirrored into visible, crawlable page HTML, so AI Overviews/Bing/standard search crawlers never see it.
- Minor data-integrity issue: at least two listings (icon-design-living, studio-portal-dos-corais) have a title/H1 that says "Studio" while specs list 2 bedrooms — a contradiction that can make AI answers low-confidence.

### 2. Brand Authority Signals — 5/100 (Critical)
Checked and confirmed absent: Wikipedia (EN/PT), Reddit, YouTube, LinkedIn, ReclameAqui/reviews, and — most importantly for this vertical — **Google Business Profile/Maps** and the three major Brazilian property portals (ZAP Imóveis, VivaReal, Imovelweb). The only external links that exist are self-declared Instagram/Facebook in the site's own schema, unverified by any third party. For a local-intent business, this is the single largest score drag in the whole audit and the top-ranked fix below.

### 3. Content Quality & E-E-A-T — 31/100 (Poor)
- **Trustworthiness is the strongest sub-score** (CRECI 21971J, CNPJ, full address, phone all consistently shown) — but there is **no privacy/LGPD notice** despite a lead-capture form on `/contato`.
- **Zero named brokers** anywhere, despite copy repeatedly referencing "nossos corretores."
- Duplicated near-verbatim boilerplate between the homepage and `/sobre`.
- `/financie` and `/negocie` are ~25-word CTA stubs with no real content.
- `/sobre` promises "Conheça nossa história" but delivers no founding date, milestones, or history.
- No reviews/testimonials anywhere on the site.

### 4. Technical Foundations — 80/100 (Good)
- **SSR: 97/100.** Fully server-rendered, JSON-LD included, zero JS-execution dependency — ideal for AI crawlers.
- **Security headers: 35/100 — the weakest technical area.** No CSP, no X-Frame-Options, no X-Content-Type-Options, no Referrer-Policy, no Permissions-Policy; HSTS present but missing `includeSubDomains`/`preload`.
- Missing OG/Twitter/canonical tags on homepage, `/sobre`, `/contato` — notable because the homepage is the page most likely to be shared via WhatsApp (the site's primary CTA) and currently has **zero social preview**.
- Duplicated title-suffix bug on `/sobre` and `/contato` ("... | Grupo Alves Imóveis | Grupo Alves Imóveis").
- Sitemap `lastmod` is identical across all 27 URLs (build-time, not content-time) — defeats its purpose as a freshness signal.

### 5. Structured Data — 55/100 (Fair)
- Good, non-generic pattern already in place: `RealEstateAgent` sitewide + `RealEstateListing`/`Apartment`/`Offer` per property, correctly distinguishing sale vs. rental via `businessFunction`. This is more sophisticated than most small-agency sites.
- **Critical gap:** CRECI license and CNPJ appear in footer text on every page but are **completely absent from the JSON-LD** (`identifier`/`taxID`).
- Missing `geo`, `openingHoursSpecification`, `priceRange`, `areaServed`, full `postalCode`, and a Google Business Profile URL in `sameAs`.
- `offers.seller` duplicates a partial org stub instead of referencing the sitewide entity via `@id` — fragments the entity graph.
- Explicit guardrail from the audit: **do not** switch to generic `Product` schema as some SEO blogs suggest — Google has issued manual actions for `Product` misuse on non-retail-goods listings. Keep the current `RealEstateListing` pattern.

### 6. Platform Optimization — 41/100 (Fair)
| Platform | Score |
|---|---|
| ChatGPT Web Search | 51 |
| Perplexity AI | 46 |
| Bing Copilot | 44 |
| Google AI Overviews | 40 |
| Google Gemini | 23 (weakest — no GBP/Maps presence at all) |

Cross-platform fixes that move multiple scores at once: Google Business Profile (Gemini, AIO, Bing), mirroring llms.txt FAQ content into real on-page HTML + FAQPage schema (AIO, ChatGPT, Perplexity), and real per-listing "last updated" dates instead of a uniform build timestamp (ChatGPT, Perplexity, AIO). Also found: `/todos-os-imoveis?regiao=Boa%20Viagem` returns an identical title/H1 to the unfiltered page — there is no unique, indexable "imóveis em Boa Viagem" page despite this being the highest-value local query pattern.

---

## Prioritized Action Plan

### Critical (do first — biggest score impact, mostly low effort)
1. **Claim and verify a Google Business Profile** for "Grupo Alves Imóveis" (Rua Padre Carapuceiro, 752 - Sala 1308, Boa Viagem, Recife, category Imobiliária, CRECI 21971J visible, hours, photos). Link it via `sameAs`. Affects Brand Authority, Platform (esp. Gemini), and Structured Data simultaneously — the single highest-leverage fix in this audit.
2. **Add security headers** site-wide (`next.config.js` `headers()` or `vercel.json`): CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`; extend HSTS to `includeSubDomains; preload`.
3. **Add CRECI and CNPJ to the `RealEstateAgent` JSON-LD** (`identifier`/PropertyValue for CRECI, `taxID` for CNPJ) — currently in footer text only, invisible to structured-data consumers.
4. **Add an LGPD/privacy notice** — `/contato` collects Nome/E-mail/Telefone/Mensagem with zero data-protection disclosure.
5. **Name individual brokers** — add bios, photos, and individual CRECI numbers to `/sobre` or a new `/corretores` page; copy already references "nossos corretores" with no faces behind it.

### High
6. List the agency and its properties on **ZAP Imóveis, VivaReal, or Imovelweb** under the exact name "Grupo Alves Imóveis."
7. Mirror the llms.txt FAQ content into **visible on-page FAQ sections + `FAQPage` schema** on `/aluguel`, `/imoveis`, `/todos-os-imoveis`.
8. Write real **300–600 word descriptive paragraphs** per property page (distance to beach, pet policy, view, furnishing — currently just spec badges + price + WhatsApp button).
9. Fix **missing OG/Twitter/canonical tags** on homepage, `/sobre`, `/contato`.
10. Fix the **duplicated title-suffix bug** on `/sobre` and `/contato`.
11. Rewrite `/sobre` to remove duplicated boilerplate and add concrete differentiators (founding year, deal volume, milestones) instead of the unfulfilled "Conheça nossa história" promise.
12. Enrich `RealEstateAgent` schema: `geo`, `openingHoursSpecification`, `priceRange`, `areaServed`, full `postalCode`; link `offers.seller` via `@id` instead of duplicating org data.
13. Seed **reviews/testimonials/social proof** — currently zero anywhere on the site.
14. Build **distinct indexable neighborhood pages** (e.g. `/imoveis-boa-viagem`) to replace the `?regiao=` query-string filter, which currently returns duplicate titles/H1s.

### Medium
15. Fix sitemap `lastmod` to reflect real per-page update dates, not a shared build timestamp.
16. Build out `/financie` and `/negocie` into real content (financing mechanics, negotiation process) instead of ~25-word CTA stubs.
17. Add `alt` text to the 13 empty-alt gallery images on listing pages.
18. Verify Bing Webmaster Tools (`msvalidate.01`) and implement IndexNow for faster re-indexing of listing changes.
19. Add a `Content-Signal:` directive to `robots.txt` (per contentsignals.org) now that AI crawlers are already fully allowed.
20. Give the hero/LCP image `fetchPriority="high"` and add `rel="preconnect"` for `googletagmanager.com`.

### Low
21. Publish `/llms-full.txt` with complete long-form content.
22. Remove the unnecessary `Access-Control-Allow-Origin: *` header on HTML document responses.
23. Fix the "Studio" title vs. "2 quartos" spec contradiction on at least two listings.
24. Add 1–2 neighborhood/buying-process guide pages (e.g. ITBI, escritura, financing basics) for topical depth.
25. **Guardrail, not a task:** do not adopt generic `Product` schema for listings — the current `RealEstateListing`+`Offer` pattern is the safer, already-correct choice.

---

## Methodology Note
This audit used live fetches of the homepage, robots.txt, sitemap.xml, llms.txt, and 6+ representative pages (property listings, `/sobre`, `/contato`, `/todos-os-imoveis`, filtered variants), analyzed in parallel across five specialized passes (AI visibility/citability/crawlers/brand, platform optimization, technical SEO, content/E-E-A-T, schema markup). No Lighthouse/CrUX run was available in this environment — validate the Core Web Vitals findings with PageSpeed Insights field data before prioritizing performance work.
