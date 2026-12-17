import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { whatsappHref } from "./content";
import WhatsAppLink from "../components/WhatsAppLink";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="section" style={{ minHeight: "72vh", display: "flex", alignItems: "center" }}>
        <div className="wrap" style={{ textAlign: "center", maxWidth: 760 }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>Erro 404</span>
          <h1 className="display" style={{ fontSize: "clamp(2.4rem, 6vw, 4.8rem)", marginTop: 18, marginBottom: 18 }}>
            Essa página não <span className="accent">existe</span>.
          </h1>
          <p className="lead" style={{ margin: "0 auto 32px", maxWidth: 560 }}>
            O link pode estar errado ou a página foi movida. Você pode voltar para o início ou falar comigo no WhatsApp.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-primary">Voltar para o início</Link>
            <WhatsAppLink href={whatsappHref} label="not_found_whatsapp" className="btn btn-ghost">
              Falar no WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
