import {
  lookup,
  excerpt,
  WikipediaUnavailableError,
  type LookupFailure,
} from "@/field/wiki";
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
      <Search key={q} />
      <Suspense key={q} fallback={<p role="status">Looking up {q}…</p>}>
        <Lookup q={q} />
      </Suspense>
    </main>
  );
}
// Three different things can go wrong and a reader deserves to know
// which: Wikipedia ran out of time, Wikipedia answered badly, or the
// search simply matched nothing. Collapsing all three into "taking too
// long" tells two thirds of readers something untrue.
const FAILURE_COPY: Record<LookupFailure, string> = {
  timeout: "Wikipedia is taking too long",
  upstream: "Wikipedia could not answer right now",
};
async function Lookup({ q }: { q: string }) {
  const outcome = await lookup(q).then(
    (value) => ({ failure: null, value }),
    (error: unknown) => ({
      failure:
        error instanceof WikipediaUnavailableError
          ? error.kind
          : ("upstream" as LookupFailure),
      value: null,
    }),
  );
  const data = outcome.value;
  if (!data?.first)
    return (
      <article>
        <h1>
          {outcome.failure ? FAILURE_COPY[outcome.failure] : "No matching topic"}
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
        <Link href="/featured">Browse visual guides →</Link>
      </article>
    );
  const { first, others } = data;
  const text = excerpt(first.extract ?? "") || first.description;
  const url =
    "https://en.wikipedia.org/wiki/" +
    encodeURIComponent(first.title.replaceAll(" ", "_"));
  return (
    <article>
      <div className="label">Wikipedia · Quick read</div>
      <h1>{first.title}</h1>
      {text && <p className="lead">{text}</p>}
      <aside>
        Excerpt from <a href={url}>Wikipedia contributors</a> ·{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">
          CC BY-SA 4.0
        </a>{" "}
        · Shortened for display
      </aside>
      {first.pageprops?.disambiguation === undefined && text && (
        <More key={first.title} title={first.title} />
      )}
      {others.length > 0 && (
        <>
          <h2>Other matches</h2>
          <div className="matches">
            {others.map((s) => (
              <Link key={s} href={destination(s)}>
                {s} →
              </Link>
            ))}
          </div>
        </>
      )}
    </article>
  );
}
