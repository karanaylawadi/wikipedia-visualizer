import { notFound } from "next/navigation";
import { guides, origin } from "@/field/guides";
import { relatedExplainersForGuide } from "@/field/explainers";
import { formatGuideDate, guideUpdated } from "@/field/guideDates";
import { primaryHubForGuide } from "@/field/hubs";
import { pilotImageForGuide } from "@/field/pilotImages";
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
  const pilotImg = pilotImageForGuide(g);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      ...(pilotImg ? { images: [{ url: pilotImg.path, alt: pilotImg.alt }] } : {}),
    },
    ...(pilotImg ? { twitter: { card: "summary_large_image", images: [pilotImg.path] } } : {}),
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
  const hub = primaryHubForGuide(g.slug);
  const pilotImg = pilotImageForGuide(g);
  const primaryCards = g.links.slice(0, 4);
  const extraLinks = g.links.slice(4);

  const articleLd = {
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
    ...(pilotImg ? { image: origin + pilotImg.path } : {}),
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
  };

  const breadcrumbLd = hub
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Visual Guides",
            item: origin + "/featured",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: hub.name,
            item: origin + hub.path,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: g.title,
            item: origin + "/guide/" + g.slug,
          },
        ],
      }
    : null;

  return (
    <main className="reader">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleLd).replaceAll("<", "\\u003c"),
          }}
        />
        {breadcrumbLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(breadcrumbLd).replaceAll("<", "\\u003c"),
            }}
          />
        )}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/featured">← Visual Guides</Link>
          <span aria-hidden="true">/</span>
          {hub ? (
            <Link href={hub.path} className="pill-badge">
              {hub.name}
            </Link>
          ) : (
            <span className="pill-badge">{g.category}</span>
          )}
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
          <Cards ids={primaryCards} explainers={relatedExplainers} />
          {extraLinks.length > 0 && (
            <ul
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem 1.25rem",
                listStyle: "none",
                padding: 0,
                marginTop: "1rem",
              }}
            >
              {extraLinks.map((id) => {
                const target = guides[id];
                if (!target) return null;
                return (
                  <li key={target.slug}>
                    <Link href={"/guide/" + target.slug}>{target.title} →</Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
