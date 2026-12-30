import { notFound } from "next/navigation";
import Link from "next/link";
import { origin } from "@/field/guides";
import { explainers, isPublicExplainer } from "@/field/explainers";
import { ArticleSections } from "@/field/ArticleSections";
import { Cards } from "@/field/Cards";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return explainers.map(({ slug }) => ({ slug }));
}

async function get({ params }: Props) {
  const { slug } = await params;
  return explainers.find((e) => e.slug === slug) ?? notFound();
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// Timeline dates are YYYY-MM-DD; show them as "28 December 2026".
function formatDate(date: string) {
  return dateFormat.format(new Date(date + "T00:00:00Z"));
}

export async function generateMetadata(props: Props) {
  const e = await get(props);
  const url = "/explained/" + e.slug;
  const title = e.seoTitle ?? e.title;
  const description = e.metaDescription ?? e.answer;
  return {
    title,
    description,
    alternates: { canonical: url },
    // Drafts shown on a preview build must never be indexed.
    robots: isPublicExplainer(e.slug) ? undefined : { index: false, follow: false },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      ...(e.published ? { publishedTime: e.published } : {}),
      modifiedTime: e.updated,
    },
  };
}

export default async function Page(props: Props) {
  const e = await get(props);
  const url = origin + "/explained/" + e.slug;
  const timeline = e.development.timeline;

  return (
    <main className="reader">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "@id": url + "#article",
              headline: e.title,
              description: e.answer,
              url,
              inLanguage: "en",
              isAccessibleForFree: true,
              mainEntityOfPage: url,
              ...(e.published ? { datePublished: e.published } : {}),
              dateModified: e.updated,
              author: {
                "@type": "Organization",
                name: e.byline,
                url: origin + "/about",
              },
              publisher: {
                "@type": "Organization",
                name: "Team Visualizer.wiki",
                url: origin + "/about",
              },
              about: { "@type": "Thing", name: e.topic },
              citation: e.explainerSources.map((s) => s.url),
            }).replaceAll("<", "\\u003c"),
          }}
        />
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/explained">← Explained</Link>
          <span aria-hidden="true">/</span>
          <span className="pill-badge">{e.category}</span>
        </nav>
        <h1>{e.title}</h1>
        <p className="label">
          By {e.byline}
          {e.published ? ` · Published ${formatDate(e.published)}` : " · Draft, not published"}
          {` · Updated ${formatDate(e.updated)}`}
        </p>
        <p>
          <strong>What happened:</strong> {e.development.event}
        </p>
        <ArticleSections guide={e} />
        {timeline.length >= 3 && (
          <section className="facts-panel" aria-labelledby="timeline-heading">
            <h2 id="timeline-heading">Timeline</h2>
            <ul>
              {timeline.map((t) => (
                <li key={t.date + t.event}>
                  <strong>{formatDate(t.date)}:</strong> {t.event}
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
      {e.links.length > 0 && (
        <section aria-labelledby="keep-exploring-heading">
          <h2 id="keep-exploring-heading">Keep exploring</h2>
          <Cards ids={e.links} />
        </section>
      )}
    </main>
  );
}
