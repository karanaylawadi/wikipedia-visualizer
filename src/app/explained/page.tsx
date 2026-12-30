import { notFound } from "next/navigation";
import Link from "next/link";
import { Print } from "@/field/Art";
import { explainers, approvedExplainers } from "@/field/explainers";

export const metadata = {
  title: "Science explained: recent discoveries and missions",
  alternates: { canonical: "/explained" },
  description:
    "Short, source-backed explainers on recent science and space news, each with a diagram, a dated timeline and links to the primary sources.",
  // The index is indexable only once at least one explainer is public.
  robots: approvedExplainers.length > 0 ? undefined : { index: false, follow: false },
};

export default function ExplainedIndex() {
  if (explainers.length === 0) notFound();
  return (
    <main className="library">
      <header className="library-header">
        <span className="pill-badge">Explained</span>
        <h1 style={{ marginTop: 12 }}>Science explained</h1>
        <p>
          Recent discoveries and missions, explained with a diagram and the
          primary sources behind each claim.
        </p>
      </header>
      <div className="cards">
        {explainers.map((e) => (
          <Link key={e.slug} href={"/explained/" + e.slug} className="guide-card">
            <Print slug={e.slug} cover={e.cover} />
            <div className="guide-card-body">
              <span className="label">{e.category}</span>
              <h3>{e.title}</h3>
              <p className="guide-card-excerpt">{e.answer}</p>
              <span className="guide-card-cta">Read explainer →</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
