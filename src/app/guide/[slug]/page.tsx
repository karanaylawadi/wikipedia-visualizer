import { notFound } from "next/navigation";
import { guides, origin } from "@/field/guides";
import Diagram from "@/field/Diagram";
import { Cards } from "@/field/Cards";
import type { GuideFactItem } from "@/field/visuals/types";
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
  const title = g.seoTitle ?? g.title;
  const description = g.metaDescription ?? g.answer;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url },
  };
}

export default async function Page(props: Props) {
  const g = await get(props);
  const facts: GuideFactItem[] =
    g.factItems?.slice(0, 5) ?? g.facts.slice(0, 5).map((text) => ({ text }));
  const paragraphs = g.paragraphs?.length ? g.paragraphs : [g.body];
  const sources = g.sources?.length
    ? g.sources
    : [{ url: g.source, publisher: g.publisher }];
  const wikiTopic = g.wikipediaTitle ?? g.topic;

  return (
    <main className="reader">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "@id": origin + "/guide/" + g.slug + "#article",
              headline: g.title,
              description: g.answer,
              url: origin + "/guide/" + g.slug,
              inLanguage: "en",
              isAccessibleForFree: true,
              mainEntityOfPage: origin + "/guide/" + g.slug,
              author: {
                "@type": "Organization",
                name: "Team Visualizer.wiki",
                url: origin + "/about",
              },
              publisher: {
                "@type": "Organization",
                name: "Team Visualizer.wiki",
                url: origin + "/about",
              },
              about: {
                "@type": "Thing",
                name: g.topic,
              },
              citation: sources.map((s) => s.url),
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
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {g.commonMistake && (
          <p className="common-mistake">
            <strong>Common misconception:</strong> {g.commonMistake}
          </p>
        )}
        {facts.length > 0 && (
          <section className="facts-panel" aria-labelledby="dyk-heading">
            <h2 id="dyk-heading">Did you know?</h2>
            <ul>
              {facts.map((f) => (
                <li key={f.text}>
                  {f.headline ? (
                    <>
                      <strong>{f.headline}:</strong> {f.text}
                    </>
                  ) : (
                    f.text
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
        {g.faq && g.faq.length > 0 && (
          <section className="faq-section" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Frequently asked questions</h2>
            <dl className="faq-list">
              {g.faq.map((item) => (
                <div key={item.q} className="faq-item">
                  <dt>{item.q}</dt>
                  <dd>{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <aside>
          Sources &amp; further reading
          {sources.map((s) => (
            <span key={s.url}>
              {" · "}
              <a href={s.url}>
                {s.title ? `${s.publisher}: ${s.title}` : s.publisher}
              </a>
            </span>
          ))}
          {" · "}
          <a
            href={
              "https://en.wikipedia.org/wiki/" +
              encodeURIComponent(wikiTopic.replaceAll(" ", "_"))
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
