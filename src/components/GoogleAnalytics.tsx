"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  GA4_ENABLED,
  GA_MEASUREMENT_ID,
  getAnalyticsConsent,
  isAnalyticsHost,
  loadAnalyticsTag,
  subscribeToAnalyticsConsent,
  trackEvent,
  trackPageView,
} from "@/lib/gtag";

const subscribeToHost = () => () => {};
const getServerHostSnapshot = () => false;
const getHostSnapshot = () =>
  typeof window !== "undefined" && isAnalyticsHost(window.location.hostname);
const getServerConsentSnapshot = () => null;

export default function GoogleAnalytics() {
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
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const navigationKey = `${pathname}?${searchParams?.toString() ?? ""}`;
  const canTrack =
    GA4_ENABLED &&
    Boolean(GA_MEASUREMENT_ID) &&
    onPublicSite &&
    consent === "granted";
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const lastPageView = useRef<string | null>(null);
  const lastGuideView = useRef<string | null>(null);

  useEffect(() => {
    if (!canTrack || !GA_MEASUREMENT_ID) return;
    return loadAnalyticsTag(() => setScriptLoaded(true));
  }, [canTrack, setScriptLoaded]);

  useEffect(() => {
    if (!canTrack || !scriptLoaded || !pathname) {
      lastPageView.current = null;
      return;
    }

    if (lastPageView.current === navigationKey) return;
    lastPageView.current = navigationKey;
    trackPageView(pathname);
    if (pathname.startsWith("/guide/") && lastGuideView.current !== pathname) {
      lastGuideView.current = pathname;
      trackEvent({ action: "guide_view", category: "engagement" });
    }
  }, [canTrack, navigationKey, pathname, scriptLoaded]);

  return null;
}
