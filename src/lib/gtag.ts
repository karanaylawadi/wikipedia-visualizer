export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Only the public site belongs in the production property. Preview, local,
// and arbitrary deployment aliases are deliberately excluded.
export function isAnalyticsHost(hostname: string): boolean {
  return hostname === "www.visualizer.wiki" || hostname === "visualizer.wiki";
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type EventParams = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
};

export function trackEvent({ action, category, label, value }: EventParams) {
  if (
    !GA_MEASUREMENT_ID ||
    typeof window === "undefined" ||
    !isAnalyticsHost(window.location.hostname)
  ) {
    return;
  }

  window.gtag?.("event", action, {
    event_category: category,
    event_label: label,
    value,
  });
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
  trackEvent({
    action: "timeline_card_clicked",
    category: "engagement",
    label: title,
  });
}

export function trackRelatedTopicClicked(title: string) {
  trackEvent({
    action: "related_topic_clicked",
    category: "engagement",
    label: title,
  });
}

export function trackCarouselCardClicked(title: string) {
  trackEvent({
    action: "carousel_card_clicked",
    category: "engagement",
    label: title,
  });
}

