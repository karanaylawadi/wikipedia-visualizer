import { Suspense } from "react";
import Link from "next/link";
import { Baskervville, Lato } from "next/font/google";
import { Surprise } from "@/field/Search";
import { origin } from "@/field/guides";
import { explainers } from "@/field/explainers";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import "./globals.css";

const baskervville = Baskervville({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Visualizer.wiki — Sourced visual guides to science and nature",
    template: "%s | Visualizer.wiki",
  },
  description:
    "Short, sourced visual guides to space, oceans, weather and everyday science, each with a diagram you can explore.",
  verification: { google: "bvKGYR_AZdGrVDgA68Cupls_CPMOrR6ijdFfA1AirkE" },
  other: { "google-adsense-account": "ca-pub-4829369000566167" },
  manifest: "/manifest.json",
};

export const viewport = { themeColor: "#FAF9F6" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${baskervville.variable} ${lato.variable}`}>
      <body>
        <Suspense>
          <GoogleAnalytics />
          <AnalyticsConsent />
        </Suspense>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <header className="site-header">
          <nav className="site-nav" aria-label="Primary">
            <Link href="/" className="brand">
              <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
                <path
                  d="M2 9Q11 9 19 16V36Q11 29 2 29ZM38 9Q29 9 21 16V36Q29 29 38 29Z"
                  fill="#1C3D82"
                />
                <circle cx="20" cy="6" r="5" fill="#A8411B" />
              </svg>
              <span>
                Visualizer<em>.wiki</em>
              </span>
            </Link>
            <div className="nav-links">
              <Link href="/featured">Visual Guides</Link>
              {explainers.length > 0 && (
                <Link className="nav-wide" href="/explained">
                  Explained
                </Link>
              )}
              <Link className="nav-wide" href="/about">
                About
              </Link>
              <Surprise />
            </div>
          </nav>
        </header>
        <div id="main-content" className="page-shell">
          {children}
        </div>
        <footer className="site-footer">
          <div className="footer-inner">
            <Link href="/" className="footer-brand">
              Visualizer.wiki
            </Link>
            <div className="footer-links">
              <Link href="/featured">Visual Guides</Link>
              {explainers.length > 0 && <Link href="/explained">Explained</Link>}
              <Link href="/about">About &amp; sources</Link>
              <Link href="/about#contact">Contact</Link>
              <Link href="/privacy">Privacy</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
