"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { trackingEnabled, trackConversion, CONSENT_KEY } from "@/data/tracking";

type Choice = "granted" | "denied";

// Fallback for browsers that block storage: the choice lasts this visit.
let sessionChoice: Choice | null = null;
const listeners = new Set<() => void>();

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    if (v === "granted" || v === "denied") return v;
  } catch {
    // ignore
  }
  return sessionChoice;
}

function saveChoice(choice: Choice) {
  sessionChoice = choice;
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage blocked: the choice applies to this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function applyConsent(choice: Choice) {
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

// Shows the cookie banner and counts phone and WhatsApp taps as conversions.
// The Google tags themselves load from <head> (see headTrackingScript in
// data/tracking.ts). Renders nothing while no tracking ID is set.
export default function GoogleAds() {
  const enabled = trackingEnabled;
  // "pending" on the server so the banner never flashes before we know.
  const choice = useSyncExternalStore(subscribe, readChoice, () => "pending" as const);
  const showBanner = choice === null;

  useEffect(() => {
    if (!enabled) return;

    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackConversion("call");
      else if (href.includes("wa.me/")) trackConversion("whatsapp");
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  if (!enabled) return null;

  function choose(choice: Choice) {
    applyConsent(choice);
    saveChoice(choice);
  }

  return (
    <>
      {showBanner && (
        <div
          role="dialog"
          aria-label="Cookie choices"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper p-4 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] sm:p-5"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-soft">
              We use cookies to see which of our adverts bring enquiries.
              They&apos;re only set if you accept.{" "}
              <Link href="/privacy-policy" className="underline">
                Privacy policy
              </Link>
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="rounded-sm border border-ink/20 px-4 py-2 text-sm font-semibold text-ink hover:border-ink"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-paper hover:bg-accent-dark"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
