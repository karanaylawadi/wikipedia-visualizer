import { notFound } from "next/navigation";
import { guides, origin } from "@/field/guides";
import { relatedExplainersForGuide } from "@/field/explainers";
import { formatGuideDate, guideUpdated } from "@/field/guideDates";
import { Cards } from "@/field/Cards";
import { ArticleSections } from "@/field/ArticleSections";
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
  const guideIndex = guides.indexOf(g);
  const relatedExplainers = guideIndex >= 0 ? relatedExplainersForGuide(guideIndex) : [];
  const sources = g.sources?.length
    ? g.sources
    : [{ url: g.source, publisher: g.publisher }];
  const updated = guideUpdated(g.slug);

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
              ...(updated ? { dateModified: updated } : {}),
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
        <p className="guide-byline">
          By <Link href="/about">Team Visualizer.wiki</Link>
          {updated && (
            <>
              {" "}
              <span aria-hidden="true">·</span> Updated{" "}
              <time dateTime={updated}>{formatGuideDate(updated)}</time>
            </>
          )}
        </p>
        <ArticleSections guide={g} />
      </article>
      {(g.links.length > 0 || relatedExplainers.length > 0) && (
        <section aria-labelledby="keep-exploring-heading">
          <h2 id="keep-exploring-heading">Keep exploring</h2>
          <Cards ids={g.links} explainers={relatedExplainers} />
        </section>
      )}
    </main>
  );
}
