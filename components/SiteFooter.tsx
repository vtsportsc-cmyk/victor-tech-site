 "use client";

import Link from "next/link";
import Logo from "./Logo";
import { person, whatsappHref, nav } from "../app/content";
import { trackWhatsAppClick } from "../lib/analytics";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-col">
            <Logo />
            <p>{person.role}. Ativos digitais que vendem 24 horas por dia, em c?digo nativo e com foco absoluto em convers?o.</p>
          </div>
          <div className="footer-col">
            <h4>Navega??o</h4>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <Link href="/politica-de-privacidade">Pol?tica de privacidade</Link>
          </div>
          <div className="footer-col">
            <h4>Contato</h4>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick("footer", whatsappHref)}>
              WhatsApp {person.whatsappLabel}
            </a>
            <a href={person.instagramUrl} target="_blank" rel="noopener noreferrer">
              @{person.instagram}
            </a>
            <a href={person.mapsUrl} target="_blank" rel="noopener noreferrer">
              {person.location}
            </a>
            <button type="button" className="footer-cookie-btn" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>
              Gerenciar cookies
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>? {person.year} {person.brand}. Todos os direitos reservados.</span>
          <span>C?digo nativo ? SSL &amp; LGPD ? Foco em convers?o</span>
        </div>
      </div>
    </footer>
  );
}
