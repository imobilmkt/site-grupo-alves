import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a Grupo Alves Imóveis trata os dados pessoais coletados no site, em conformidade com a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PoliticaDePrivacidadePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <h1 className="font-serif-display text-3xl text-navy-900 md:text-4xl">
        Política de Privacidade
      </h1>
      <p className="mt-3 text-sm text-navy-800/60">Última atualização: dezembro de 2026</p>

      <div className="mt-10 space-y-8 text-navy-800/85">
        <div>
          <h2 className="font-serif-display text-xl text-navy-900">1. Quem somos</h2>
          <p className="mt-3">
            Este site é operado por {site.name} ({site.creci}), CNPJ {site.cnpj}, com sede em{" "}
            {site.address.line1}, {site.address.line2}. Esta política explica, de acordo com a Lei
            Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD), quais dados pessoais coletamos
            neste site, para que usamos e quais direitos você tem sobre eles.
          </p>
        </div>

        <div>
          <h2 className="font-serif-display text-xl text-navy-900">2. Dados que coletamos</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Formulário de contato:</strong> ao preencher o formulário em{" "}
              <a href="/contato" className="text-gold-600 underline-offset-2 hover:underline">
                /contato
              </a>
              , o nome, e-mail, telefone e mensagem informados são usados para montar uma mensagem
              que é aberta diretamente no seu WhatsApp, para você mesmo enviar a um de nossos
              corretores. O site não armazena esses dados em nenhum servidor ou banco de dados —
              eles só chegam até nós se você efetivamente enviar a mensagem pelo WhatsApp, e
              passam então a ser tratados dentro da nossa conversa com você naquele aplicativo.
            </li>
            <li>
              <strong>Dados de navegação e anúncios:</strong> usamos o Google Tag Manager/Google
              Ads (gtag.js) para medir o desempenho de campanhas publicitárias e entender como os
              visitantes usam o site. Esses serviços podem coletar dados como endereço IP,
              dispositivo e páginas visitadas, de acordo com as políticas de privacidade do Google.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-serif-display text-xl text-navy-900">3. Para que usamos seus dados</h2>
          <p className="mt-3">
            Usamos os dados do formulário de contato exclusivamente para responder às suas
            dúvidas e apresentar imóveis compatíveis com o seu interesse. Usamos os dados de
            navegação para medir e melhorar a eficácia das nossas campanhas de divulgação.
          </p>
        </div>

        <div>
          <h2 className="font-serif-display text-xl text-navy-900">4. Com quem compartilhamos</h2>
          <p className="mt-3">
            Não vendemos nem compartilhamos seus dados pessoais com terceiros para fins de
            marketing. Os dados de navegação são processados pelo Google (Google Ads/Tag Manager)
            nos termos da política de privacidade da própria Google.
          </p>
        </div>

        <div>
          <h2 className="font-serif-display text-xl text-navy-900">5. Seus direitos</h2>
          <p className="mt-3">
            Nos termos da LGPD, você pode solicitar a qualquer momento a confirmação, o acesso, a
            correção ou a exclusão dos seus dados pessoais, além de revogar consentimentos dados
            anteriormente. Para exercer esses direitos, entre em contato pelo e-mail{" "}
            <a href={`mailto:${site.email}`} className="text-gold-600 underline-offset-2 hover:underline">
              {site.email}
            </a>{" "}
            ou pelo telefone/WhatsApp {site.phoneDisplay}.
          </p>
        </div>

        <div>
          <h2 className="font-serif-display text-xl text-navy-900">6. Alterações desta política</h2>
          <p className="mt-3">
            Esta política pode ser atualizada periodicamente para refletir mudanças nas nossas
            práticas ou em exigências legais. Recomendamos revisá-la de tempos em tempos.
          </p>
        </div>
      </div>
    </section>
  );
}
