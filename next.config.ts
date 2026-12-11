import type { NextConfig } from "next";

// CSP liberando apenas o que o site de fato usa: Google tag/ads (conversão de
// campanhas), Google Maps (iframe de localização em /contato) e as imagens de
// capa hospedadas no Unsplash usadas em /sobre.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://googleads.g.doubleclick.net",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://images.unsplash.com https://www.google.com https://www.gstatic.com https://www.googletagmanager.com https://googleads.g.doubleclick.net",
  "font-src 'self' data:",
  "connect-src 'self' https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.google.com",
  "frame-src https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // O site não usa cookies/sessão cross-origin nem expõe API para outros
  // domínios consumirem; restringe o CORS permissivo por padrão da Vercel.
  { key: "Access-Control-Allow-Origin", value: "https://www.grupoalvesimoveis.com.br" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // A cota de otimização de imagens da Vercel é compartilhada entre todos
    // os sites do time e já foi excedida, fazendo o next/image devolver 402
    // (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED) em produção — as fotos dos
    // imóveis existem e são leves (poucas centenas de KB), então servimos
    // os arquivos originais direto, sem depender dessa cota.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // O site antigo cadastrava imóveis em /imovel/<slug>/<id> (e um
      // formato curto /imovel/a/<id>). Essas páginas ainda estão indexadas
      // no Google, mas os anúncios/imóveis não existem mais — redireciona
      // para a listagem de imóveis à venda, em vez de deixar um 404.
      {
        source: "/imovel/:path*",
        destination: "/imoveis",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
