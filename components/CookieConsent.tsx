"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CONSENT_KEY = "vt_cookie_consent";

type Consent = "accepted" | "rejected" | null;

function readConsent(): Consent {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(CONSENT_KEY);
  return v === "accepted" || v === "rejected" ? v : null;
}

function writeConsent(value: Exclude<Consent, null>) {
  window.localStorage.setItem(CONSENT_KEY, value);
  window.dispatchEvent(new Event("cookie-consent-changed"));
}

export default function CookieConsent() {
  const [consent, setConsent] = useState<Consent>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const current = readConsent();
    setConsent(current);
    setOpen(current === null);
    const onManage = () => setOpen(true);
    const onChanged = () => {
      const next = readConsent();
      setConsent(next);
      if (next) setOpen(false);
    };
    window.addEventListener("open-cookie-settings", onManage);
    window.addEventListener("cookie-consent-changed", onChanged);
    return () => {
      window.removeEventListener("open-cookie-settings", onManage);
      window.removeEventListener("cookie-consent-changed", onChanged);
    };
  }, []);

  if (!open) return null;

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Prefer?ncias de cookies">
      <div className="cookie-banner__inner">
        <p className="cookie-banner__text">
          Usamos cookies de an?lise para entender o uso do site e melhorar a experi?ncia. Eles s? s?o carregados se voc? aceitar.
          {" "}
          <Link href="/politica-de-privacidade" className="cookie-banner__link">Pol?tica de privacidade</Link>
        </p>
        <div className="cookie-banner__actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => { writeConsent("rejected"); setConsent("rejected"); setOpen(false); }}
          >
            Recusar
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => { writeConsent("accepted"); setConsent("accepted"); setOpen(false); }}
          >
            Aceitar
          </button>
        </div>
        {consent && (
          <p className="cookie-banner__status">
            Prefer?ncia atual: {consent === "accepted" ? "aceito" : "recusado"}.
          </p>
        )}
      </div>
    </div>
  );
}
