/**
 * FILE: src/lib/cookie-consent.ts
 *
 * Pure, dependency-free cookie consent schema, serialization, and event helpers.
 * No third-party tracking scripts are loaded by default; optional categories
 * gate future scripts only after explicit visitor opt-in.
 */

export const COOKIE_CONSENT_STORAGE_KEY = "tf_cookie_consent_v1";
export const COOKIE_CONSENT_COOKIE_NAME = "tf_cookie_consent";
export const COOKIE_CONSENT_VERSION = 1;
export const COOKIE_CONSENT_MAX_AGE_SEC = 60 * 60 * 24 * 365; // 1 year
export const OPEN_COOKIE_PREFERENCES_EVENT = "tf:open-cookie-preferences";

export type ConsentCategory = "essential" | "analytics" | "marketing";

export interface CookieConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
}

export interface StoredCookieConsent {
  version: typeof COOKIE_CONSENT_VERSION;
  preferences: CookieConsentPreferences;
  updatedAt: string;
}

export const DEFAULT_COOKIE_PREFERENCES: CookieConsentPreferences = {
  essential: true,
  analytics: false,
  marketing: false,
};

export function createConsentRecord(
  input: Pick<CookieConsentPreferences, "analytics" | "marketing">,
  now: Date = new Date()
): StoredCookieConsent {
  return {
    version: COOKIE_CONSENT_VERSION,
    preferences: {
      essential: true,
      analytics: Boolean(input.analytics),
      marketing: Boolean(input.marketing),
    },
    updatedAt: now.toISOString(),
  };
}

export function parseStoredConsent(raw: string | null | undefined): StoredCookieConsent | null {
  if (!raw || typeof raw !== "string") return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const obj = parsed as Record<string, unknown>;
    if (obj.version !== COOKIE_CONSENT_VERSION) return null;
    if (typeof obj.updatedAt !== "string" || !obj.updatedAt.trim()) return null;
    const prefs = obj.preferences;
    if (!prefs || typeof prefs !== "object") return null;
    const p = prefs as Record<string, unknown>;
    if (typeof p.analytics !== "boolean" || typeof p.marketing !== "boolean") {
      return null;
    }
    return {
      version: COOKIE_CONSENT_VERSION,
      preferences: {
        essential: true,
        analytics: p.analytics,
        marketing: p.marketing,
      },
      updatedAt: obj.updatedAt,
    };
  } catch {
    return null;
  }
}

export function hasConsentFor(
  record: StoredCookieConsent | null,
  category: ConsentCategory
): boolean {
  if (category === "essential") return true;
  if (!record) return false;
  return Boolean(record.preferences[category]);
}

export function buildConsentCookieString(
  record: StoredCookieConsent,
  isHttps: boolean
): string {
  const encoded = encodeURIComponent(
    JSON.stringify({
      v: record.version,
      a: record.preferences.analytics ? 1 : 0,
      m: record.preferences.marketing ? 1 : 0,
    })
  );
  const parts = [
    `${COOKIE_CONSENT_COOKIE_NAME}=${encoded}`,
    `Max-Age=${COOKIE_CONSENT_MAX_AGE_SEC}`,
    "Path=/",
    "SameSite=Lax",
  ];
  if (isHttps) {
    parts.push("Secure");
  }
  return parts.join("; ");
}

export function openCookiePreferences() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_PREFERENCES_EVENT));
}
