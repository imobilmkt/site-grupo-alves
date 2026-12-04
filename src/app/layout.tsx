import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site, siteUrl } from "@/lib/site";
import { formatPrice, properties } from "@/data/properties";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const defaultTitle = "Grupo Alves Imóveis - Compra, Venda e Aluguel de Imóveis";
const defaultDescription =
  "O imóvel que você procura e o atendimento que você merece. Compra, venda e aluguel de imóveis em Recife e região.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Grupo Alves Imóveis",
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  // Define o preview padrão (WhatsApp, Instagram, redes sociais) para toda
  // página que não defina o seu próprio openGraph/twitter — a maioria das
  // páginas do site hoje não define, então herdam este bloco.
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    images: [
      {
        url: `${siteUrl}/hero/boa-viagem.jpg`,
        width: 1200,
        height: 630,
        alt: "Vista aérea da orla de Boa Viagem, em Recife",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [`${siteUrl}/hero/boa-viagem.jpg`],
  },
};

// Coordenadas do escritório (Rua Padre Carapuceiro, 752, Boa Viagem, Recife),
// as mesmas usadas no embed do Google Maps em /contato.
const officeGeo = { latitude: -8.11686828122629, longitude: -34.90424552459198 };

const areaServed = [
  { "@type": "City", name: "Recife" },
  { "@type": "City", name: "Jaboatão dos Guararapes" },
  { "@type": "Place", name: "Boa Viagem" },
  { "@type": "Place", name: "Alphaville Francisco Brennand" },
  { "@type": "Place", name: "Alphaville PE1 e PE2" },
  { "@type": "Place", name: "Barra de Jangada" },
  { "@type": "Place", name: "Tamarineira" },
  { "@type": "Place", name: "Candeias" },
];

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${siteUrl}/#organization`,
  name: site.name,
  url: siteUrl,
  logo: `${siteUrl}/logo.jpeg`,
  image: `${siteUrl}/logo.jpeg`,
  description: defaultDescription,
  telephone: `+${site.phoneWhatsapp}`,
  email: site.email,
  // Identificador exigido para imobiliárias no Brasil (CRECI); schema.org não
  // tem uma propriedade dedicada, então usamos o padrão do setor
  // (identifier/PropertyValue), igual se faz para registros profissionais
  // (CRM, OAB etc.). O CNPJ tem propriedade própria: taxID.
  identifier: {
    "@type": "PropertyValue",
    propertyID: "CRECI-PE",
    value: site.creci,
  },
  taxID: site.cnpj,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Recife",
    addressRegion: "PE",
    postalCode: "51020-280",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: officeGeo.latitude,
    longitude: officeGeo.longitude,
  },
  areaServed,
  // Calculado a partir do estoque real de imóveis à venda, para nunca ficar
  // desatualizado conforme imóveis entram/saem do catálogo.
  priceRange: (() => {
    const salePrices = properties.filter((p) => p.purpose === "Venda").map((p) => p.price);
    if (salePrices.length === 0) return undefined;
    return `${formatPrice(Math.min(...salePrices), "Venda")} - ${formatPrice(Math.max(...salePrices), "Venda")}`;
  })(),
  foundingDate: site.foundingDate,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: site.openingHours.days,
    opens: site.openingHours.opens,
    closes: site.openingHours.closes,
  },
  // Nota real e número de avaliações do Perfil da Empresa no Google
  // (verificado em 2026-12-03) — não um número estimado ou gerado.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.googleRating.value,
    reviewCount: site.googleRating.count,
  },
  sameAs: [site.social.instagram, site.social.facebook, site.googleBusinessProfileUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Encurta a conexão TCP/TLS com o GTM, que compete com a imagem da
            hero (LCP) pela banda disponível no carregamento inicial. */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18542799643"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18542799643');

            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              gtag('event', 'conversion', {
                  'send_to': 'AW-18542799643/x0_cCNSVva4dEJvW8olF',
                  'value': 1.0,
                  'currency': 'BRL',
                  'event_callback': callback
              });
              return false;
            }
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
