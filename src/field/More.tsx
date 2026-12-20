"use client";
import { useState } from "react";
import type {
  SurprisingInsight,
  GraphTriple,
  TimelineEvent,
} from "@/types/knowledge";
import { destination } from "./guides";
import Link from "next/link";
import { containsPlaceholder } from "@/lib/knowledge/placeholderDetector";

interface Analysis {
  qualityStatus: string;
  article: { title: string; thumbnail?: string };
  editorialBrief: string;
  didYouKnow: SurprisingInsight[];
  timeline: TimelineEvent[];
  knowledgeGraph: GraphTriple[];
  exploredTopics: { title: string }[];
}

const valid = (s: string) =>
  s?.trim() &&
  !containsPlaceholder(s) &&
  !/(==|\[Fact |\b(?:isbn|doi|retrieved|bibliography|citations)\b)/i.test(s);

export default function More({ title }: { title: string }) {
  const [data, set] = useState<Analysis | null>(null);
  const [state, status] = useState("idle");

  async function load() {
    status("pending");
    try {
      const result = await fetch("/api/analyze", {
        method: "POST",
        body: JSON.stringify({ topic: title }),
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(65000),
      });
      if (!result.ok) throw Error();
      const d: Analysis = await result.json();
      if (
        d.qualityStatus === "FAIL" ||
        d.article.title.toLowerCase() !== title.toLowerCase()
      ) {
        throw Error();
      }
      d.timeline = (d.timeline ?? []).filter(
        (e) =>
          valid(e.headline) &&
          valid(e.year) &&
          !/^\s*(in|of|for|and)\b/i.test(e.headline),
      );
      if (d.timeline.length < 3) d.timeline = [];
      d.didYouKnow = (d.didYouKnow ?? [])
        .filter((x) => valid(x.fact))
        .slice(0, 5);
      if (!valid(d.editorialBrief)) d.editorialBrief = "";
      if (!d.editorialBrief && !d.didYouKnow.length && !d.timeline.length) {
        throw Error();
      }
      set(d);
    } catch {
      status("error");
    }
  }

  if (!data) {
    return (
      <div className="more">
        <button
          type="button"
          className="go"
          disabled={state === "pending"}
          onClick={load}
        >
          {state === "pending"
            ? "Preparing extra details…"
            : "Explore with AI →"}
        </button>
        <small role="status">
          {state === "error"
            ? "Extra details unavailable. You can still read the source."
            : "Optional · May take a minute"}
        </small>
      </div>
    );
  }

  return (
    <section aria-label="Additional details">
      {data.article.thumbnail && (
        <a href={"https://en.wikipedia.org/wiki/" + encodeURIComponent(title)}>
          {/* The optional remote thumbnail has no fixed dimensions or image proxy. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="wiki-thumb"
            src={data.article.thumbnail}
            loading="lazy"
            alt={title + " on Wikipedia"}
            onError={(e) => (e.currentTarget.hidden = true)}
          />
        </a>
      )}
      {data.editorialBrief && (
        <>
          <h2>AI overview</h2>
          {data.editorialBrief.split(/\n+/).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </>
      )}
      {data.didYouKnow && data.didYouKnow.length > 0 && (
        <section className="facts-panel" aria-labelledby="ai-dyk-heading">
          <h2 id="ai-dyk-heading">Did you know?</h2>
          <ul>
            {data.didYouKnow.map((f) => (
              <li key={f.fact}>{f.fact}</li>
            ))}
          </ul>
        </section>
      )}
      {data.timeline && data.timeline.length > 0 && (
        <>
          <h2>Timeline</h2>
          <div className="timeline-list">
            {data.timeline.map((e) => (
              <p key={e.year + e.headline} className="timeline-item">
                <strong>{e.year}</strong> · {e.headline}
              </p>
            ))}
          </div>
        </>
      )}
      {data.knowledgeGraph && data.knowledgeGraph.length > 0 && (
        <details>
          <summary>Connections</summary>
          {data.knowledgeGraph.slice(0, 6).map((t, i) => (
            <p key={i}>
              {t.subject} {t.predicate.toLowerCase().replaceAll("_", " ")}{" "}
              <Link href={destination(t.object)}>{t.object}</Link>
            </p>
          ))}
        </details>
      )}
      {data.exploredTopics && data.exploredTopics.length > 0 && (
        <div className="matches">
          {data.exploredTopics.slice(0, 3).map((t) => (
            <Link key={t.title} href={destination(t.title)}>
              {t.title} →
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
