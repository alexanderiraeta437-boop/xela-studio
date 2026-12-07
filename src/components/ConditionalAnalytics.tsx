"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { COOKIE_CONSENT_EVENT, CookiePreferences, readCookieConsent } from "@/lib/cookies";

/**
 * Privacy-first analytics loader:
 * Analytics scripts are NEVER mounted or executed unless the user explicitly
 * grants consent for analytical cookies in the consent banner or /cookies page.
 */
export function ConditionalAnalytics() {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);

  useEffect(() => {
    const prefs = readCookieConsent();
    setAnalyticsAllowed(Boolean(prefs?.analytics));

    const onUpdate = (event: Event) => {
      const custom = event as CustomEvent<CookiePreferences>;
      setAnalyticsAllowed(Boolean(custom.detail?.analytics));
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, onUpdate);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onUpdate);
  }, []);

  if (!analyticsAllowed) {
    return null;
  }

  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <>
      {gaMeasurementId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="xela-ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaMeasurementId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}
    </>
  );
}
