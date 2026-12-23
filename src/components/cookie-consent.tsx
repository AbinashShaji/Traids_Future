"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import {
  COOKIE_CONSENT_STORAGE_KEY,
  DEFAULT_COOKIE_PREFERENCES,
  OPEN_COOKIE_PREFERENCES_EVENT,
  buildConsentCookieString,
  createConsentRecord,
  parseStoredConsent,
  type ConsentCategory,
  type CookieConsentPreferences,
  type StoredCookieConsent,
} from "@/lib/cookie-consent";
import { cn } from "@/utils/cn";

function persistConsent(record: StoredCookieConsent) {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota or private browsing errors
  }
  try {
    const isHttps = window.location.protocol === "https:";
    document.cookie = buildConsentCookieString(record, isHttps);
  } catch {
    // Ignore cookie errors
  }
  window.dispatchEvent(new CustomEvent("tf:cookie-consent-updated", { detail: record }));
}

function readStoredConsent(): StoredCookieConsent | null {
  try {
    return parseStoredConsent(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

function formatSavedDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

interface CategoryDetail {
  key: ConsentCategory;
  title: string;
  summary: string;
  locked?: boolean;
  items: ReadonlyArray<{ name: string; party: string; duration: string; purpose: string }>;
}

const COOKIE_CATEGORIES: readonly CategoryDetail[] = [
  {
    key: "essential",
    title: "Strictly Necessary Cookies",
    summary:
      "Required for core website operation, navigation integrity, consent storage, and form abuse prevention. These cannot be disabled.",
    locked: true,
    items: [
      {
        name: "tf_cookie_consent",
        party: "First-party",
        duration: "12 months",
        purpose: "Stores your privacy preference selection.",
      },
      {
        name: "tf_cookie_consent_v1",
        party: "First-party (localStorage)",
        duration: "Persistent until cleared",
        purpose: "Synchronizes saved consent state across browser tabs.",
      },
    ],
  },
  {
    key: "analytics",
    title: "Analytics & Performance Cookies",
    summary:
      "Allow us to measure aggregate site performance and understand how visitors navigate pages. Disabled by default and never loaded without consent.",
    items: [
      {
        name: "None currently active",
        party: "—",
        duration: "—",
        purpose: "No third-party analytics trackers are loaded on this website.",
      },
    ],
  },
  {
    key: "marketing",
    title: "Marketing & Advertising Cookies",
    summary:
      "Reserved for measuring campaign effectiveness and delivering relevant messaging if advertising integrations are added in the future. Disabled by default.",
    items: [
      {
        name: "None currently active",
        party: "—",
        duration: "—",
        purpose: "No advertising or remarketing cookies are loaded on this website.",
      },
    ],
  },
];

export const CookieConsent: React.FC = () => {
  const [hydrated, setHydrated] = React.useState(false);
  const [bannerOpen, setBannerOpen] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<CookieConsentPreferences>(DEFAULT_COOKIE_PREFERENCES);
  const [savedAt, setSavedAt] = React.useState<string | null>(null);
  const [expandedKey, setExpandedKey] = React.useState<ConsentCategory | null>("essential");
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const existing = readStoredConsent();
      setHydrated(true);
      if (existing) {
        setDraft(existing.preferences);
        setSavedAt(existing.updatedAt);
        setBannerOpen(false);
      } else {
        setBannerOpen(true);
      }
    });

    const handleOpenPreferences = () => {
      const current = readStoredConsent();
      setDraft(current ? current.preferences : DEFAULT_COOKIE_PREFERENCES);
      setSavedAt(current ? current.updatedAt : null);
      setBannerOpen(false);
      setModalOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, handleOpenPreferences);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, handleOpenPreferences);
    };
  }, []);

  React.useEffect(() => {
    if (!modalOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
        if (!readStoredConsent()) {
          setBannerOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const applyAndClose = (next: Pick<CookieConsentPreferences, "analytics" | "marketing">) => {
    const record = createConsentRecord(next);
    persistConsent(record);
    setDraft(record.preferences);
    setSavedAt(record.updatedAt);
    setBannerOpen(false);
    setModalOpen(false);
  };

  if (!hydrated || (!bannerOpen && !modalOpen)) {
    return null;
  }

  const savedLabel = formatSavedDate(savedAt);

  return (
    <>
      {/* Corporate Bottom Notice Bar (Full-width, razor hairline, zero CLS, high contrast) */}
      {bannerOpen && !modalOpen && (
        <div
          role="region"
          aria-label="Cookie consent"
          data-tf-cookie-banner="true"
          className="fixed bottom-0 inset-x-0 z-[80] border-t border-white/[0.12] bg-[#09090b]/[0.98] backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        >
          <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:pr-24 py-4 sm:py-[18px] flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8">
            <div className="max-w-3xl">
              <p className="text-[13px] text-[#d4d4d8] leading-[1.55]">
                <span className="font-semibold text-white">Your privacy matters.</span>{" "}
                We use essential cookies to keep this website functioning reliably and securely. Optional analytics and marketing cookies remain off unless you choose to enable them. Review our{" "}
                <Link
                  href="/privacy#cookies"
                  className="text-white underline underline-offset-[3px] decoration-white/40 hover:decoration-white transition-colors"
                >
                  Cookie Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setBannerOpen(false);
                  setModalOpen(true);
                }}
                className="h-9 px-3.5 text-[12.5px] font-medium text-[#a1a1aa] hover:text-white underline underline-offset-[3px] decoration-white/25 hover:decoration-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] rounded-[4px]"
              >
                Customize Preferences
              </button>

              <button
                type="button"
                onClick={() => applyAndClose({ analytics: false, marketing: false })}
                className="h-9 px-4 rounded-[4px] border border-white/[0.2] bg-transparent text-[12.5px] font-medium text-white hover:bg-white/[0.07] hover:border-white/[0.35] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
              >
                Reject Optional
              </button>

              <button
                type="button"
                onClick={() => applyAndClose({ analytics: true, marketing: true })}
                className="h-9 px-5 rounded-[4px] bg-white text-[#09090b] text-[12.5px] font-semibold hover:bg-[#e4e4e7] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Corporate Privacy Preference Center Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
          className="fixed inset-0 z-[95] flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <div
            aria-hidden="true"
            onClick={() => {
              setModalOpen(false);
              if (!readStoredConsent()) setBannerOpen(true);
            }}
            className="absolute inset-0 bg-[#000000]/72 backdrop-blur-[2px]"
          />

          <div className="relative z-10 w-full sm:max-w-[600px] bg-[#09090b] border-t sm:border border-white/[0.14] sm:rounded-[6px] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.85)] flex flex-col max-h-[90svh] sm:max-h-[84svh]">
            {/* Modal Header */}
            <div className="px-5 sm:px-7 py-5 border-b border-white/[0.1] flex items-start justify-between gap-4 shrink-0">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#a1a1aa] mb-1">
                  Triads Future
                </p>
                <h2
                  id="cookie-preferences-title"
                  className="text-[19px] sm:text-xl font-semibold text-white tracking-[-0.015em]"
                >
                  Privacy Preference Center
                </h2>
                <p className="text-[13px] text-[#a1a1aa] leading-relaxed mt-1.5">
                  Control how browser storage is used on this site. Changes take effect immediately and can be updated anytime via{" "}
                  <Link
                    href="/privacy#cookies"
                    onClick={() => setModalOpen(false)}
                    className="text-white underline underline-offset-[3px] decoration-white/35 hover:decoration-white"
                  >
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close cookie preferences"
                onClick={() => {
                  setModalOpen(false);
                  if (!readStoredConsent()) setBannerOpen(true);
                }}
                className="w-8 h-8 rounded-[4px] border border-white/[0.14] flex items-center justify-center text-[#a1a1aa] hover:text-white hover:border-white/[0.3] hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Category List */}
            <div className="px-5 sm:px-7 py-2 overflow-y-auto divide-y divide-white/[0.09]">
              {COOKIE_CATEGORIES.map((cat) => {
                const isExpanded = expandedKey === cat.key;
                const isEnabled = cat.locked ? true : draft[cat.key];

                return (
                  <div key={cat.key} className="py-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-[14px] font-semibold text-white">
                          {cat.title}
                        </h3>
                        <p className="text-[12.5px] text-[#a1a1aa] leading-[1.55] mt-1">
                          {cat.summary}
                        </p>
                      </div>

                      {cat.locked ? (
                        <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#a1a1aa] pt-0.5 whitespace-nowrap">
                          Always Active
                        </span>
                      ) : (
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isEnabled}
                          aria-label={`Toggle ${cat.title}`}
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              [cat.key]: !prev[cat.key as "analytics" | "marketing"],
                            }))
                          }
                          className={cn(
                            "relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full border transition-colors cursor-pointer mt-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]",
                            isEnabled
                              ? "bg-[#1677FF] border-[#1677FF]"
                              : "bg-white/[0.08] border-white/[0.2]"
                          )}
                        >
                          <span
                            className={cn(
                              "inline-block h-[16px] w-[16px] rounded-full bg-white transition-transform",
                              isEnabled ? "translate-x-[20px]" : "translate-x-[2px]"
                            )}
                          />
                        </button>
                      )}
                    </div>

                    {/* Expandable Storage Register */}
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedKey((prev) => (prev === cat.key ? null : cat.key))
                      }
                      className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#d4d4d8] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                    >
                      <span>{isExpanded ? "Hide cookie details" : "View cookie details"}</span>
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-3 border border-white/[0.09] rounded-[4px] bg-white/[0.02] overflow-x-auto">
                        <table className="w-full text-left border-collapse text-[11.5px]">
                          <thead>
                            <tr className="border-b border-white/[0.08] text-[#a1a1aa]">
                              <th className="py-2 px-3 font-medium">Name</th>
                              <th className="py-2 px-3 font-medium">Type</th>
                              <th className="py-2 px-3 font-medium">Retention</th>
                              <th className="py-2 px-3 font-medium">Purpose</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/[0.06] text-[#d4d4d8]">
                            {cat.items.map((item) => (
                              <tr key={`${cat.key}-${item.name}`}>
                                <td className="py-2 px-3 font-mono text-[11px] text-white whitespace-nowrap">
                                  {item.name}
                                </td>
                                <td className="py-2 px-3 whitespace-nowrap">{item.party}</td>
                                <td className="py-2 px-3 whitespace-nowrap">{item.duration}</td>
                                <td className="py-2 px-3 min-w-[160px]">{item.purpose}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Modal Footer Actions */}
            <div className="px-5 sm:px-7 py-4 border-t border-white/[0.1] bg-[#09090b] sm:rounded-b-[6px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:pb-4">
              <div className="text-[11px] text-[#71717a] min-h-[16px]">
                {savedLabel ? `Last saved: ${savedLabel}` : "No preferences saved yet"}
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyAndClose({ analytics: false, marketing: false })}
                  className="h-9 px-4 rounded-[4px] border border-white/[0.2] bg-transparent text-[12.5px] font-medium text-white hover:bg-white/[0.07] hover:border-white/[0.35] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyAndClose({ analytics: draft.analytics, marketing: draft.marketing })
                  }
                  className="h-9 px-4 rounded-[4px] border border-white/[0.2] bg-white/[0.08] text-[12.5px] font-medium text-white hover:bg-white/[0.14] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={() => applyAndClose({ analytics: true, marketing: true })}
                  className="h-9 px-5 rounded-[4px] bg-white text-[#09090b] text-[12.5px] font-semibold hover:bg-[#e4e4e7] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
