import Link from "next/link";
import { Search } from "@/field/Search";
import Diagram from "@/field/Diagram";
import { guides } from "@/field/guides";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const spotlight = guides[0];
  const featuredFact = spotlight.facts[0];
  const categories = [...new Set(guides.map((g) => g.category))];

  return (
    <main className="home-main">
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="home-hero-copy">
          <div className="home-eyebrow">
            <span className="pill-badge">Interactive Discovery</span>
          </div>
          <h1 id="home-heading">
            Stay <em>curious.</em>
          </h1>
          <p className="home-subtitle">
            Search any Wikipedia topic in a few clear lines, or explore an
            interactive visual guide.
          </p>
          <Search />
          <div className="try">
            <span>Try</span>
            {["Black holes", "Marie Curie", "Dinosaurs"].map((t) => (
              <Link key={t} href={"/results?topic=" + encodeURIComponent(t)}>
                {t}
              </Link>
            ))}
          </div>
          <div className="home-actions">
            <Link href="/featured" className="btn-secondary">
              Browse Visual Guides <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <aside
          className="discovery-spotlight"
          aria-labelledby="spotlight-heading"
        >
          <div className="discovery-spotlight-head">
            <div>
              <span className="label">{spotlight.category}</span>
              <h2 id="spotlight-heading">{spotlight.title}</h2>
            </div>
            <Link
              href={"/guide/" + spotlight.slug}
              className="discovery-link"
            >
              Read guide →
            </Link>
          </div>
          <Diagram guide={spotlight} />
        </aside>
      </section>

      {featuredFact && spotlight.source && spotlight.publisher && (
        <section className="dyk-callout" aria-label="Did you know">
          <div>
            <div className="dyk-label">Did you know?</div>
            <p className="dyk-text">{featuredFact}</p>
            <p className="dyk-source">
              Source:{" "}
              <a href={spotlight.source}>{spotlight.publisher}</a> ·{" "}
              <Link href={"/guide/" + spotlight.slug}>{spotlight.title}</Link>
            </p>
          </div>
        </section>
      )}

      <section
        className="home-directory-strip"
        aria-labelledby="directory-strip-heading"
      >
        <div>
          <h2 id="directory-strip-heading">Visual Guides directory</h2>
          <p>
            {guides.length} interactive guides across{" "}
            {categories.join(", ")}.
          </p>
        </div>
        <Link href="/featured" className="btn-secondary">
          Explore all guides <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
