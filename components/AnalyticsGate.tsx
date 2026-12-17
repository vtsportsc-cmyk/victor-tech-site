"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import GoogleAnalytics from "./GoogleAnalytics";

const CONSENT_KEY = "vt_cookie_consent";
const GTM_ID = "GTM-KFV4PFK2";

function hasConsent() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(CONSENT_KEY) === "accepted";
}

export default function AnalyticsGate() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => setEnabled(hasConsent());
    sync();
    window.addEventListener("cookie-consent-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cookie-consent-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <>
      <GoogleAnalytics />
      {enabled ? <Analytics /> : null}
      {enabled ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
            strategy="afterInteractive"
          />
          <Script id="gtm-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = window.gtag || gtag;
              gtag('js', new Date());
            `}
          </Script>
        </>
      ) : null}
    </>
  );
}
