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
        <Link className="label" href="/featured">
          ← Guides
        </Link>{" "}
        / {g.category}
        <h1>{g.title}</h1>
        <p className="lead">{g.answer}</p>
        <Diagram key={g.slug} guide={g} />
        <p>{g.body}</p>
        <h2>Did you know?</h2>
        <ul>
          {g.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <aside>
          Sources & further reading · <a href={g.source}>{g.publisher}</a> ·{" "}
          <a
            href={
              "https://en.wikipedia.org/wiki/" + encodeURIComponent(g.topic)
            }
          >
            Wikipedia
          </a>
        </aside>
      </article>
      <h2>Keep exploring</h2>
      <Cards ids={g.links} />
    </main>
  );
}
