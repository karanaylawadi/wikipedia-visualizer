import { notFound } from "next/navigation";
import { guides, origin } from "@/field/guides";
import Diagram from "@/field/Diagram";
import { Cards } from "@/field/Cards";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function get({ params }: Props) {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const g = await get(props);
  const url = "/guide/" + g.slug;
  return {
    title: g.title,
    description: g.answer,
    alternates: { canonical: url },
    openGraph: { type: "article", title: g.title, description: g.answer, url },
  };
}

export default async function Page(props: Props) {
  const g = await get(props);
  const facts = g.facts.slice(0, 5);

  return (
    <main className="reader">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: g.title,
              description: g.answer,
              mainEntityOfPage: origin + "/guide/" + g.slug,
              author: {
                "@type": "Organization",
                name: "Visualizer.wiki",
                url: origin + "/about",
              },
              citation: g.source,
            }).replaceAll("<", "\\u003c"),
          }}
        />
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/featured">← Visual Guides</Link>
          <span aria-hidden="true">/</span>
          <span className="pill-badge">{g.category}</span>
        </nav>
        <h1>{g.title}</h1>
        <p className="lead">{g.answer}</p>
        <Diagram key={g.slug} guide={g} />
        <p>{g.body}</p>
        {facts.length > 0 && (
          <section className="facts-panel" aria-labelledby="dyk-heading">
            <h2 id="dyk-heading">Did you know?</h2>
            <ul>
              {facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        )}
        <aside>
          Sources &amp; further reading ·{" "}
          <a href={g.source}>{g.publisher}</a> ·{" "}
          <a
            href={
              "https://en.wikipedia.org/wiki/" + encodeURIComponent(g.topic)
            }
          >
            Wikipedia
          </a>
        </aside>
      </article>
      {g.links.length > 0 && (
        <section aria-labelledby="keep-exploring-heading">
          <h2 id="keep-exploring-heading">Keep exploring</h2>
          <Cards ids={g.links} />
        </section>
      )}
    </main>
  );
}
