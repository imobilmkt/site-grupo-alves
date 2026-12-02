import type { Metadata } from "next";
import Image from "next/image";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const metadata: Metadata = {
  title: "Trabalhe Conosco",
  description:
    "Quer fazer parte do time da Grupo Alves Imóveis? Envie seu currículo pelo WhatsApp ou e-mail e venha trabalhar com a gente.",
  alternates: { canonical: "/trabalhe-conosco" },
};

const WORK_WITH_US_MESSAGE =
  "Olá! Vim pela página Trabalhe Conosco do site da Grupo Alves Imóveis e tenho interesse em fazer parte do time.";

export default function TrabalheConoscoPage() {
  return (
    <>
      <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-navy-950 py-20 text-center text-cream md:py-28">
        <Image
          src="/hero/boa-viagem.jpg"
          alt="Vista aérea da orla de Boa Viagem, em Recife"
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "50% 64%" }}
        />
        <div className="absolute inset-0 bg-navy-950/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />

        <div className="relative mx-auto max-w-xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            Grupo Alves Imóveis
          </p>
          <h1 className="font-serif-display text-3xl md:text-4xl">Trabalhe conosco</h1>
          <p className="mt-5 text-cream/70">
            Buscamos pessoas comprometidas e com vontade de crescer no mercado imobiliário.
            Envie seu currículo e conte pra gente como você pode contribuir com o time da
            Grupo Alves Imóveis.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-serif-display text-2xl text-navy-900 md:text-3xl">
            Como enviar seu currículo
          </h2>
          <p className="mt-4 text-navy-800/80">
            Fale com a gente pelo WhatsApp ou envie seu currículo por e-mail. Analisamos cada
            candidatura com atenção e entramos em contato caso surja uma oportunidade compatível
            com o seu perfil.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4">
            <WhatsAppButton
              href={whatsappLink(WORK_WITH_US_MESSAGE)}
              className="flex items-center gap-2 rounded-lg bg-[#25D366] px-8 py-3 text-sm font-semibold text-white transition hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </WhatsAppButton>

            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Trabalhe Conosco - Grupo Alves Imóveis")}`}
              className="flex items-center gap-2 rounded-lg border border-navy-900 px-8 py-3 text-sm font-semibold text-navy-900 transition hover:bg-navy-900 hover:text-gold-400"
            >
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
