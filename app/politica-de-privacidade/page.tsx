import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { person } from "../content";

export const metadata: Metadata = {
  title: "Pol?tica de Privacidade ? Victor.Tech",
  description: "Pol?tica de privacidade do site Victor.Tech: quais dados podem ser tratados, cookies, analytics e como falar conosco.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PoliticaPrivacidadePage() {
  return (
    <>
      <SiteHeader />
      <main className="section" style={{ paddingTop: 56 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Legal</span>
          <h1 className="display" style={{ marginTop: 18, marginBottom: 18, fontSize: "clamp(2rem, 5vw, 3.4rem)" }}>
            Pol?tica de Privacidade
          </h1>
          <p className="lead">?ltima atualiza??o: 16/12/2026</p>

          <div className="policy-content" style={{ display: "grid", gap: 22, marginTop: 28, color: "var(--ink-dim)", lineHeight: 1.8 }}>
            <p>
              Esta Pol?tica descreve como o {person.brand} trata dados pessoais neste site, em conformidade com a LGPD (Lei n? 13.709/2018).
            </p>

            <section>
              <h2 style={{ color: "var(--ink)", fontSize: "1.4rem", marginBottom: 8 }}>1. Controlador e contato</h2>
              <p>
                Controlador: {person.brand} ({person.name}). Contato: WhatsApp {person.whatsappLabel} ({person.instagramUrl ? <a href={person.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>Instagram @{person.instagram}</a> : null}).
                Para solicita??es sobre privacidade, use o WhatsApp.
              </p>
            </section>

            <section>
              <h2 style={{ color: "var(--ink)", fontSize: "1.4rem", marginBottom: 8 }}>2. Quais dados podem ser tratados</h2>
              <p><strong>Contato por WhatsApp:</strong> se voc? clicar para falar no WhatsApp, os dados que voc? enviar (como nome, telefone e mensagem) ser?o tratados pelo WhatsApp/Meta conforme as pol?ticas deles.</p>
              <p><strong>Dados de navega??o/analytics:</strong> se voc? aceitar os cookies de an?lise, podemos coletar dados t?cnicos de uso (p?ginas visitadas, dispositivo/navegador, eventos como clique em bot?o de WhatsApp), apenas para medir uso do site e melhorar a experi?ncia.</p>
              <p><strong>Dados t?cnicos essenciais:</strong> a hospedagem pode registrar dados t?cnicos b?sicos para funcionamento e seguran?a.</p>
              <p>N?o solicitamos dados sens?veis. Evite enviar por mensagem dados desnecess?rios.</p>
            </section>

            <section>
              <h2 style={{ color: "var(--ink)", fontSize: "1.4rem", marginBottom: 8 }}>3. Finalidades e bases legais</h2>
              <p><strong>Responder contato iniciado por voc?:</strong> procedimentos preliminares a pedido do titular (art. 7?, V) e/ou leg?timo interesse (art. 7?, IX), conforme o caso.</p>
              <p><strong>Medir uso do site (analytics):</strong> consentimento (art. 7?, I), quando voc? aceita no banner de cookies.</p>
              <p><strong>Seguran?a/funcionamento:</strong> leg?timo interesse (art. 7?, IX) e/ou obriga??o legal (art. 7?, II), quando aplic?vel.</p>
            </section>

            <section>
              <h2 style={{ color: "var(--ink)", fontSize: "1.4rem", marginBottom: 8 }}>4. Cookies e analytics</h2>
              <p><strong>Necess?rios:</strong> funcionamento b?sico do site.</p>
              <p><strong>Anal?ticos:</strong> Google Analytics 4 (quando configurado) e Vercel Analytics podem ser usados para medir audi?ncia/desempenho. Eles s? s?o carregados ap?s o seu aceite no banner.</p>
              <p>Voc? pode aceitar ou recusar no banner e alterar sua escolha a qualquer momento pelo bot?o ?Gerenciar cookies? no rodap?.</p>
            </section>

            <section>
              <h2 style={{ color: "var(--ink)", fontSize: "1.4rem", marginBottom: 8 }}>5. Compartilhamento</h2>
              <p>N?o vendemos dados pessoais. Pode haver compartilhamento com: WhatsApp/Meta (quando voc? inicia contato), Google (analytics, se aceito), Vercel (hospedagem/infraestrutura) e autoridades quando exigido por lei.</p>
            </section>

            <section>
              <h2 style={{ color: "var(--ink)", fontSize: "1.4rem", marginBottom: 8 }}>6. Seus direitos</h2>
              <p>Voc? pode pedir confirma??o de tratamento, acesso, corre??o, elimina??o quando cab?vel, informa??o sobre compartilhamento e revoga??o do consentimento (art. 18 da LGPD), pelo WhatsApp informado acima.</p>
            </section>

            <section>
              <h2 style={{ color: "var(--ink)", fontSize: "1.4rem", marginBottom: 8 }}>7. Altera??es</h2>
              <p>A vers?o vigente ser? a publicada nesta p?gina com a data de atualiza??o.</p>
            </section>

            <p style={{ marginTop: 10 }}>
              <Link href="/" className="btn btn-ghost">Voltar para o in?cio</Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
