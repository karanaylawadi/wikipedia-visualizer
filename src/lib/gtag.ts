export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
export const GA4_ENABLED = process.env.NEXT_PUBLIC_GA4_ENABLED === "true";
const CONSENT_STORAGE_KEY = "visualizer-analytics-consent-v1";
const CONSENT_CHANGE_EVENT = "visualizer:analytics-consent-change";
let consentOverride: AnalyticsConsent | undefined;

export type AnalyticsConsent = "granted" | "denied" | null;

// Only the public site belongs in the production property. Preview, local,
// and arbitrary deployment aliases are deliberately excluded.
export function isAnalyticsHost(hostname: string): boolean {
  return hostname === "www.visualizer.wiki" || hostname === "visualizer.wiki";
}

export function getAnalyticsConsent(): AnalyticsConsent {
  if (typeof window === "undefined") return null;
  if (consentOverride !== undefined) return consentOverride;

  try {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch (error) {
    if (error instanceof DOMException) return null;
    throw error;
  }
}

export function saveAnalyticsConsent(consent: Exclude<AnalyticsConsent, null>): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  } catch (error) {
    if (error instanceof DOMException) {
      consentOverride = consent === "denied" ? "denied" : null;
      if (consent === "denied") {
        try {
          window.localStorage.removeItem(CONSENT_STORAGE_KEY);
        } catch (removeError) {
          if (!(removeError instanceof DOMException)) throw removeError;
        }
      }
      window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
      return false;
    }
    throw error;
  }

  consentOverride = undefined;
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  return true;
}

export function subscribeToAnalyticsConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const onStorage = () => {
    consentOverride = undefined;
    callback();
  };
  window.addEventListener(CONSENT_CHANGE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function isAnalyticsPermitted(hostname?: string): boolean {
  const activeHostname =
    hostname ?? (typeof window === "undefined" ? "" : window.location.hostname);

  return (
    GA4_ENABLED &&
    Boolean(GA_MEASUREMENT_ID) &&
    isAnalyticsHost(activeHostname) &&
    getAnalyticsConsent() === "granted"
  );
}

export function safeAnalyticsPath(pathname: string): string {
  const path = pathname.split(/[?#]/, 1)[0] || "/";
  if (path === "/" || ["/featured", "/about", "/privacy", "/results"].includes(path)) {
    return path;
  }
  if (path.startsWith("/guide/")) return "/guide";
  return "/other";
}

export function buildPageViewParams(pathname: string, origin: string) {
  const path = safeAnalyticsPath(pathname);
  return {
    page_location: origin + path,
    page_referrer: origin,
    page_title: path,
  };
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type EventParams = {
  action:
    | "search"
    | "topic_opened"
    | "timeline_card_clicked"
    | "related_topic_clicked"
    | "carousel_card_clicked";
  category?: "engagement";
};

export function configureAnalyticsTag(
  gtag: NonNullable<Window["gtag"]>,
  measurementId: string,
) {
  gtag("js", new Date());
  gtag("config", measurementId, {
    send_page_view: false,
    ignore_referrer: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

export function loadAnalyticsTag(onLoad: () => void): () => void {
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    !GA_MEASUREMENT_ID ||
    !isAnalyticsPermitted()
  ) {
    return () => {};
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };
  configureAnalyticsTag(window.gtag, GA_MEASUREMENT_ID);

  let active = true;
  const script = document.createElement("script");
  script.id = "ga4-consent-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.onload = () => {
    if (active) onLoad();
  };
  script.onerror = () => {
    console.error("Google Analytics failed to load; analytics remains unavailable.");
  };
  document.head.appendChild(script);

  return () => {
    active = false;
    script.remove();
    window.gtag = undefined;
    window.dataLayer = undefined;
  };
}

export function trackEvent({ action, category }: EventParams) {
  if (
    typeof window === "undefined" ||
    !isAnalyticsPermitted()
  ) {
    return;
  }

  window.gtag?.("event", action, {
    event_category: category,
  });
}

export function trackPageView(pathname: string) {
  if (typeof window === "undefined" || !isAnalyticsPermitted()) return;

  window.gtag?.(
    "event",
    "page_view",
    buildPageViewParams(pathname, window.location.origin),
  );
}

export function trackSearch(query: string) {
  if (!query.trim()) return;
  trackEvent({
    action: "search",
    category: "engagement",
  });
}

export function trackTopicOpened(topic: string) {
  if (!topic.trim()) return;
  trackEvent({
    action: "topic_opened",
    category: "engagement",
  });
}

export function trackTimelineCardClicked(title: string) {
  if (!title.trim()) return;
  trackEvent({
    action: "timeline_card_clicked",
    category: "engagement",
  });
}

export function trackRelatedTopicClicked(title: string) {
  if (!title.trim()) return;
  trackEvent({
    action: "related_topic_clicked",
    category: "engagement",
  });
}

export function trackCarouselCardClicked(title: string) {
  if (!title.trim()) return;
  trackEvent({
    action: "carousel_card_clicked",
    category: "engagement",
  });
}

