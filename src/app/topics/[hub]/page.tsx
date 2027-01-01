import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, origin } from "@/field/guides";
import { hubBySlug, hubs } from "@/field/hubs";
import { Cards } from "@/field/Cards";

type Props = { params: Promise<{ hub: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return hubs.map(({ slug }) => ({ hub: slug }));
}

async function get({ params }: Props) {
  const { hub } = await params;
  return hubBySlug(hub) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const h = await get(props);
  return {
    title: h.seoTitle,
    description: h.metaDescription,
    alternates: { canonical: h.path },
    openGraph: {
      type: "website",
      title: h.seoTitle,
      description: h.metaDescription,
      url: h.path,
    },
  };
}

export default async function TopicHubPage(props: Props) {
  const h = await get(props);
  const indexBySlug = new Map(guides.map((g, i) => [g.slug, i]));
  const allHubGuideSlugs = [
    ...h.sections.flatMap((s) => s.guides),
    ...h.alsoSee,
  ];
  const alsoSeeIds = h.alsoSee
    .map((slug) => indexBySlug.get(slug))
    .filter((id): id is number => id !== undefined);

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: h.name,
    description: h.metaDescription,
    url: origin + h.path,
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: allHubGuideSlugs.map((slug, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: origin + "/guide/" + slug,
      })),
    },
  };

  const breadcrumbLd = {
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
        name: h.name,
        item: origin + h.path,
      },
    ],
  };

  return (
    <main className="library">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionLd).replaceAll("<", "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replaceAll("<", "\\u003c"),
        }}
      />
      <header className="library-header">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/featured">← Visual Guides</Link>
          <span aria-hidden="true">/</span>
          <span className="pill-badge">{h.name}</span>
        </nav>
        <h1 style={{ marginTop: 12 }}>{h.name}</h1>
        <p>{h.intro}</p>
      </header>

      {h.sections.map((section) => {
        const ids = section.guides
          .map((slug) => indexBySlug.get(slug))
          .filter((id): id is number => id !== undefined);
        if (ids.length === 0) return null;
        return (
          <section key={section.title} style={{ marginTop: "2rem" }}>
            <h2>{section.title}</h2>
            <Cards ids={ids} />
          </section>
        );
      })}

      {alsoSeeIds.length > 0 && (
        <section style={{ marginTop: "2.25rem" }}>
          <h2>Also in this topic</h2>
          <Cards ids={alsoSeeIds} />
        </section>
      )}
    </main>
  );
}
