import Link from "next/link";
import Directory from "@/field/Directory";
import { hubs } from "@/field/hubs";

export const metadata = {
  title: "Interactive science guides",
  alternates: { canonical: "/featured" },
  description:
    "Compare moon phases, tides and other everyday science with short illustrated guides.",
};

export default function Featured() {
  return (
    <main className="library">
      <header className="library-header">
        <span className="pill-badge">Directory</span>
        <h1 style={{ marginTop: 12 }}>Visual guides</h1>
        <p>
          Pick a question, change one variable, and see what happens. Every
          guide pairs a concise explanation with real sources.
        </p>
      </header>
      <section aria-labelledby="featured-topics-heading" style={{ marginBottom: "1.5rem" }}>
        <h2 id="featured-topics-heading" style={{ fontSize: "1rem", marginBottom: "0.625rem" }}>
          Browse by topic
        </h2>
        <nav aria-label="Browse by topic" className="filter-pills">
          {hubs.map((h) => (
            <Link key={h.slug} href={h.path} className="filter-pill">
              {h.name}
            </Link>
          ))}
        </nav>
      </section>
      <Directory />
    </main>
  );
}
