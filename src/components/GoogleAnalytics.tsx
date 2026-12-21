"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { GA_MEASUREMENT_ID, isAnalyticsHost } from "@/lib/gtag";

// The hostname is stable for a document's lifetime. Render no tag on the
// server and during hydration, then enable it only on the public hostname.
const subscribe = () => () => {};
const getServerSnapshot = () => false;
const getSnapshot = () =>
  typeof window !== "undefined" && isAnalyticsHost(window.location.hostname);

// The production GA4 stream tracks page loads and History API changes.
// Configure the tag once; another config call on navigation can double-count.
export default function GoogleAnalytics() {
  const onPublicSite = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!GA_MEASUREMENT_ID || !onPublicSite) {
    return null;
  }

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
