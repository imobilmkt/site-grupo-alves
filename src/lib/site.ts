// Domínio de produção do site. Ainda não há um domínio definitivo, então
// usamos este placeholder — defina NEXT_PUBLIC_SITE_URL no ambiente (ex: na
// Vercel) assim que o domínio final for escolhido, sem precisar tocar no código.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://www.grupoalvesimoveis.com.br";

export const site = {
  name: "Grupo Alves Imóveis",
  creci: "CRECI 21971J",
  cnpj: "54.020.041/0001-79",
  phoneDisplay: "(81) 99619-5985",
  phoneWhatsapp: "5581996195985",
  email: "grupoalvescomercial@gmail.com",
  address: {
    line1: "Rua Padre Carapuceiro, 752 - Salas 1306/1308",
    line2: "Boa Viagem - Recife/PE, 51020-280",
    mapsQuery: "Rua Padre Carapuceiro, 752, Boa Viagem, Recife - PE, 51020-280",
  },
  social: {
    instagram: "https://www.instagram.com/grupoalvesimoveis/",
    facebook: "https://facebook.com/profile.php?id=61577472453841",
  },
  // Dados confirmados no Perfil da Empresa no Google (verificado, gerenciado
  // pela agência IMOBIL MKT) em 2026-12-03: data de abertura, horário de
  // funcionamento e avaliações reais — usados no schema.org e nos badges de
  // prova social do site.
  foundingDate: "2024-02-22",
  googleBusinessProfileUrl: "https://share.google/FrtDfMOi2DDBpruGG",
  googleRating: {
    value: 5,
    count: 13,
  },
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.phoneWhatsapp}?text=${encodeURIComponent(message)}`;
}

export function instagramLink(url?: string) {
  return url || site.social.instagram;
}

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/todos-os-imoveis", label: "Todos os Imóveis" },
  { href: "/imoveis", label: "Comprar" },
  { href: "/aluguel", label: "Alugar" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
  { href: "/financie", label: "Financie" },
  { href: "/negocie", label: "Negocie seu Imóvel" },
  { href: "/trabalhe-conosco", label: "Trabalhe Conosco" },
];
