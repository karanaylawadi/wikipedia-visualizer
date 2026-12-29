"use client";

import { useState, useSyncExternalStore } from "react";
import {
  GA4_ENABLED,
  GA_MEASUREMENT_ID,
  getAnalyticsConsent,
  isAnalyticsHost,
  saveAnalyticsConsent,
  subscribeToAnalyticsConsent,
} from "@/lib/gtag";

const subscribeToHost = () => () => {};
const getServerHostSnapshot = () => false;
const getHostSnapshot = () =>
  typeof window !== "undefined" && isAnalyticsHost(window.location.hostname);
const getServerConsentSnapshot = () => null;

export default function AnalyticsConsent() {
  const onPublicSite = useSyncExternalStore(
    subscribeToHost,
    getHostSnapshot,
    getServerHostSnapshot,
  );
  const consent = useSyncExternalStore(
    subscribeToAnalyticsConsent,
    getAnalyticsConsent,
    getServerConsentSnapshot,
  );
  const [editing, setEditing] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  if (!GA4_ENABLED || !GA_MEASUREMENT_ID || !onPublicSite) return null;

  const showChoices = consent === null || editing;
  const choose = (choice: "granted" | "denied") => {
    if (!saveAnalyticsConsent(choice)) {
      setSaveFailed(true);
      return;
    }

    setSaveFailed(false);
    setEditing(false);
  };

  return (
    <aside className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-xl">
      {showChoices ? (
        <section
          aria-labelledby="analytics-consent-title"
          className="rounded-2xl border border-[#C9C5BA] bg-[#FAF9F6] p-5 text-[#17212B] shadow-xl"
        >
          <h2 id="analytics-consent-title" className="text-xl">
            Your privacy choice
          </h2>
          <p className="mt-2 text-sm leading-6">
            Optional analytics helps us improve the guides. It is off unless you
            allow it. Search terms and full paths are not sent.
          </p>
          {saveFailed && (
            <p role="alert" className="mt-2 text-sm font-semibold text-[#A8411B]">
              We could not save your choice. Analytics is off for this visit;
              clear this site&apos;s saved data before returning.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => choose("granted")}
              className="min-h-11 rounded-full bg-[#1C3D82] px-5 py-2 text-sm font-bold text-white"
            >
              Allow optional analytics
            </button>
            <button
              type="button"
              onClick={() => choose("denied")}
              className="min-h-11 rounded-full border border-[#C9C5BA] bg-white px-5 py-2 text-sm font-bold"
            >
              Reject analytics
            </button>
          </div>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="min-h-11 rounded-full border border-[#C9C5BA] bg-[#FAF9F6] px-4 py-2 text-sm font-bold text-[#17212B] shadow-lg"
        >
          Privacy choices
        </button>
      )}
    </aside>
  );
}
