export const COOKIE_CONSENT_KEY = "xela_cookie_consent";
export const COOKIE_CONSENT_EVENT = "xela-cookie-consent-updated";

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

export function readCookieConsent(): CookiePreferences | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      advertising: Boolean(parsed.advertising),
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(prefs: Omit<CookiePreferences, "essential" | "updatedAt">): CookiePreferences {
  const full: CookiePreferences = {
    essential: true,
    analytics: prefs.analytics,
    advertising: prefs.advertising,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const serialized = JSON.stringify(full);
    window.localStorage.setItem(COOKIE_CONSENT_KEY, serialized);
    document.cookie = `${COOKIE_CONSENT_KEY}=${encodeURIComponent(serialized)}; path=/; max-age=31536000; SameSite=Lax`;
    window.dispatchEvent(new CustomEvent<CookiePreferences>(COOKIE_CONSENT_EVENT, { detail: full }));
  }

  return full;
}
