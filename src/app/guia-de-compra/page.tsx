import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const metadata: Metadata = {
  title: "Guia de Compra de Imóvel",
  description:
    "ITBI, escritura e registro de imóveis: entenda as etapas burocráticas depois de fechar negócio na compra de um imóvel em Recife.",
  alternates: { canonical: "/guia-de-compra" },
};

export default function GuiaDeCompraPage() {
  return (
    <>
      <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-navy-950 py-20 text-center text-cream md:py-28">
        <Image
          src="/hero/boa-viagem.jpg"
          alt="Vista aérea da orla de Boa Viagem, em Recife"
          fill
          className="object-cover"
          style={{ objectPosition: "50% 64%" }}
        />
        <div className="absolute inset-0 bg-navy-950/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />

        <div className="relative mx-auto max-w-xl px-6">
          <h1 className="font-serif-display text-3xl md:text-4xl">Guia de compra de imóvel</h1>
          <p className="mt-5 text-cream/70">
            Depois de fechar negócio, faltam algumas etapas burocráticas até o imóvel estar
            oficialmente no seu nome. Veja o que esperar em cada uma.
          </p>
          <WhatsAppButton
            href={whatsappLink("Olá! Tenho dúvidas sobre o processo de compra de um imóvel (ITBI, escritura, registro).")}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-8 py-3 text-sm font-semibold text-white transition hover:brightness-95"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar no WhatsApp
          </WhatsAppButton>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="space-y-8 text-navy-800/85">
            <div>
              <h2 className="font-serif-display text-xl text-navy-900">
                1. ITBI (Imposto de Transmissão de Bens Imóveis)
              </h2>
              <p className="mt-2">
                É o imposto municipal pago na transferência de propriedade de um imóvel, seja na
                compra à vista ou na quitação de um financiamento. A alíquota e a forma de cálculo
                são definidas pela prefeitura do município onde o imóvel está localizado e podem
                mudar de um ano para o outro — por isso, o valor exato deve sempre ser confirmado
                diretamente na Secretaria de Finanças da Prefeitura do Recife (ou do município do
                imóvel) antes do pagamento. Normalmente é um pré-requisito para a lavratura da
                escritura.
              </p>
            </div>
            <div>
              <h2 className="font-serif-display text-xl text-navy-900">
                2. Escritura pública de compra e venda
              </h2>
              <p className="mt-2">
                É o documento lavrado em cartório de notas que formaliza juridicamente a
                transferência do imóvel entre comprador e vendedor. Costuma ser exigida sempre que
                a compra não está sendo feita diretamente por financiamento bancário com alienação
                fiduciária (caso em que o próprio contrato do banco cumpre esse papel). Para
                lavrar a escritura, o cartório normalmente exige documentos pessoais das partes,
                certidões negativas e o comprovante de pagamento do ITBI.
              </p>
            </div>
            <div>
              <h2 className="font-serif-display text-xl text-navy-900">
                3. Registro no Cartório de Registro de Imóveis
              </h2>
              <p className="mt-2">
                É a etapa final e a que efetivamente transfere a propriedade para o novo
                proprietário perante a lei — antes do registro, mesmo com escritura assinada, o
                imóvel ainda não está formalmente em seu nome. O registro é feito no Cartório de
                Registro de Imóveis da circunscrição onde o imóvel está localizado, mediante
                apresentação da escritura (ou do contrato de financiamento) e pagamento dos
                emolumentos cartorários.
              </p>
            </div>
            <div>
              <h2 className="font-serif-display text-xl text-navy-900">Documentação geralmente envolvida</h2>
              <p className="mt-2">
                RG, CPF, certidão de estado civil, comprovante de residência e, do lado do
                imóvel, a matrícula atualizada e certidões negativas (ônus reais, ações cíveis,
                trabalhistas, entre outras exigidas pelo cartório ou pelo banco). A relação exata
                varia conforme o cartório, o banco financiador e a situação específica do imóvel e
                das partes.
              </p>
            </div>
            <p className="text-sm text-navy-800/60">
              Este guia tem caráter informativo geral e não substitui orientação jurídica ou
              contábil para o seu caso específico. Prazos, documentos exigidos e valores de taxas
              e impostos variam por município e mudam com o tempo — acompanhamos nossos clientes
              em cada uma dessas etapas, mas a confirmação final de valores e exigências deve
              sempre ser feita junto ao cartório, à prefeitura e/ou ao banco envolvidos.
            </p>
            <p>
              Quer ajuda para entender essas etapas no seu caso?{" "}
              <Link href="/financie" className="font-semibold text-gold-600 hover:underline">
                Veja também nosso guia de financiamento
              </Link>{" "}
              ou fale com um de nossos corretores pelo WhatsApp.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
