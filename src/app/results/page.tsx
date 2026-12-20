import { lookup, excerpt, WikipediaUnavailableError } from "@/field/wiki";
import { analysisEnabled } from "@/lib/ai/aiAvailability";
import { destination, findGuide } from "@/field/guides";
import { Search } from "@/field/Search";
import More from "@/field/More";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export const metadata = {
  title: "Wikipedia lookup",
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function Results({ searchParams }: Props) {
  const { topic } = await searchParams;
  const q = typeof topic === "string" ? topic.trim().slice(0, 125) : "";
  if (!q) redirect("/");
  if (findGuide(q)) redirect(destination(q));
  return (
    <main className="reader">
      <Search key={q} initialQuery={q} />
      <Suspense key={q} fallback={<p role="status">Looking up {q}…</p>}>
        <Lookup q={q} />
      </Suspense>
    </main>
  );
}

async function Lookup({ q }: { q: string }) {
  const outcome = await lookup(q).then(
    value => ({ value, failure: null }),
    (error: unknown) => ({
      value: null,
      failure: error instanceof WikipediaUnavailableError && error.kind === "timeout"
        ? "Wikipedia is taking too long"
        : "Wikipedia could not answer right now",
    }),
  );
  const data = outcome.value;
  if (!data?.first) {
    return (
      <article className="empty-panel">
        <span className="pill-badge">Lookup</span>
        <h1 style={{ marginTop: 12 }}>
          {outcome.failure ?? "No matching topic"}
        </h1>
        <p>
          Try a different search or{" "}
          <a
            href={
              "https://en.wikipedia.org/w/index.php?search=" +
              encodeURIComponent(q)
            }
          >
            look up “{q}” on Wikipedia
          </a>
          .
        </p>
        <Link href="/featured" className="btn-secondary">
          Browse visual guides →
        </Link>
      </article>
    );
  }

  const { first, others } = data;
  const text = excerpt(first.extract ?? "") || first.description;
  const url =
    "https://en.wikipedia.org/wiki/" +
    encodeURIComponent(first.title.replaceAll(" ", "_"));

  return (
    <article>
      <div className="breadcrumb">
        <span className="pill-badge">Wikipedia · Quick read</span>
      </div>
      <h1>{first.title}</h1>
      {text && <p className="lead">{text}</p>}
      <aside>
        Excerpt from <a href={url}>Wikipedia contributors</a> ·{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">
          CC BY-SA 4.0
        </a>{" "}
        · Shortened for display
      </aside>
      {analysisEnabled() && first.pageprops?.disambiguation === undefined && text && (
        <More key={first.title} title={first.title} />
      )}
      {others.length > 0 && (
        <section aria-labelledby="other-matches-heading">
          <h2 id="other-matches-heading">Other matches</h2>
          <div className="matches">
            {others.map((s) => (
              <Link key={s} href={destination(s)}>
                {s} →
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

