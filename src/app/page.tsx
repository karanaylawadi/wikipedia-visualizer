import Link from "next/link";
import { Search } from "@/field/Search";
import Diagram from "@/field/Diagram";
import { Cards } from "@/field/Cards";
import { guides } from "@/field/guides";
import { hubs } from "@/field/hubs";

export const metadata = { alternates: { canonical: "/" } };

// Hand-picked guides rebuilt with two or more sources and a labelled diagram.
const START_HERE = [
  "why-is-the-sky-blue",
  "why-are-clouds-white",
  "how-do-double-rainbows-form",
  "what-is-a-black-hole",
  "what-is-io",
  "first-airplane-flight",
];
const TRY_GUIDES = ["what-is-titan", "what-causes-the-seasons", "why-does-the-moon-change-shape"];

function guideIndexes(slugs: string[]) {
  return slugs
    .map((slug) => guides.findIndex((g) => g.slug === slug))
    .filter((i) => i >= 0);
}

export default function Home() {
  const spotlight = guides[0];
  const featuredFact = spotlight.facts[0];
  const categories = [...new Set(guides.map((g) => g.category))];
  const startHere = guideIndexes(START_HERE);
  const tryGuides = guideIndexes(TRY_GUIDES).map((i) => guides[i]);

  return (
    <main className="home-main">
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="home-hero-copy">
          <div className="home-eyebrow">
            <span className="pill-badge">Visual guides</span>
          </div>
          <h1 id="home-heading">
            Stay <em>curious.</em>
          </h1>
          <p className="home-subtitle">
            {guides.length} short visual guides to space, oceans, weather and
            everyday science. Each one answers a real question with a diagram
            you can explore and the sources behind every fact.
          </p>
          <div className="home-actions">
            <Link href="/featured" className="btn-primary">
              Browse all guides <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="try">
            <span>Start with</span>
            {tryGuides.map((g) => (
              <Link key={g.slug} href={"/guide/" + g.slug}>
                {g.title}
              </Link>
            ))}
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

      {startHere.length > 0 && (
        <section className="home-start" aria-labelledby="start-heading">
          <h2 id="start-heading">Start here</h2>
          <Cards ids={startHere} />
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

      <section aria-labelledby="browse-topics-heading" style={{ marginTop: "1.5rem" }}>
        <h2 id="browse-topics-heading" style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>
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

      <section className="home-lookup" aria-labelledby="lookup-heading">
        <h2 id="lookup-heading">Look up a Wikipedia topic</h2>
        <p>
          Search any subject for a short excerpt from English Wikipedia, with a
          link to the full article. Topics we have a guide for open the guide.
        </p>
        <Search />
      </section>
    </main>
  );
}
