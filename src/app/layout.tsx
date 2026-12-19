import { Suspense } from "react";
import Link from "next/link";
import { Surprise } from "@/field/Search";
import { origin } from "@/field/guides";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";
export const metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Visualizer.wiki — Wikipedia search and visual guides",
    template: "%s | Visualizer.wiki",
  },
  description:
    "Explore a topic in a few lines or try an interactive explanation of the natural world.",
  verification: { google: "bvKGYR_AZdGrVDgA68Cupls_CPMOrR6ijdFfA1AirkE" },
  manifest: "/manifest.json",
};
export const viewport = { themeColor: "#fffcf4" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <GoogleAnalytics />
        </Suspense>
        <header>
          <nav>
            <Link href="/" className="brand">
              <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden>
                <path
                  d="M2 9Q11 9 19 16V36Q11 29 2 29ZM38 9Q29 9 21 16V36Q29 29 38 29Z"
                  fill="#2153d6"
                />
                <circle cx="20" cy="6" r="5" fill="#fd7035" />
              </svg>
              Visualizer<span>.wiki</span>
            </Link>
            <Link href="/featured">Guides</Link>
            <Link className="wide" href="/about">
              About
            </Link>
            <Surprise />
          </nav>
        </header>
        {children}
        <footer>
          <Link href="/">Visualizer.wiki</Link>
          <Link href="/featured">All guides</Link>
          <Link href="/about">About & sources</Link>
          <Link href="/privacy">Privacy</Link>
        </footer>
      </body>
    </html>
  );
}
