import Link from "next/link";
import type { ReactNode } from "react";
import Diagram from "@/field/Diagram";
import { contextualLinksForGuide, type ContextualLink } from "@/field/hubs";
import { pilotImageForGuide } from "@/field/pilotImages";
import type { GuideFactItem, GuideWithVisual } from "@/field/visuals/types";

function renderParagraphWithLinks(
  text: string,
  links: ContextualLink[],
  paragraphIdx: number,
): ReactNode {
  const candidates = links.filter((l) => l.paragraph === paragraphIdx);
  if (candidates.length === 0) return text;

  const matches: Array<{ start: number; end: number; link: ContextualLink }> = [];
  for (const link of candidates) {
    const idx = text.indexOf(link.anchor);
    if (idx < 0) continue;
    const end = idx + link.anchor.length;
    const overlaps = matches.some((m) => !(end <= m.start || idx >= m.end));
    if (!overlaps) {
      matches.push({ start: idx, end, link });
    }
  }
  if (matches.length === 0) return text;
  matches.sort((a, b) => a.start - b.start);

  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.start > cursor) {
      nodes.push(text.slice(cursor, m.start));
    }
    nodes.push(
      <Link key={`${m.link.target}-${m.start}`} href={`/guide/${m.link.target}`}>
        {text.slice(m.start, m.end)}
      </Link>,
    );
    cursor = m.end;
  }
  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }
  return nodes;
}

// Shared article body for guides and timely explainers: answer, diagram,
// paragraphs, Did you know, FAQ and sources. Rendering only; content comes
// from the reviewed JSON files.
export function ArticleSections({ guide: g }: { guide: GuideWithVisual }) {
  const facts: GuideFactItem[] =
    g.factItems?.slice(0, 5) ?? g.facts.slice(0, 5).map((text) => ({ text }));
  const paragraphs = g.paragraphs?.length ? g.paragraphs : [g.body];
  const sources = g.sources?.length
    ? g.sources
    : [{ url: g.source, publisher: g.publisher }];
  const wikiTopic = g.wikipediaTitle ?? g.topic;
  const contextualLinks = contextualLinksForGuide(g.slug);
  const pilotImg = pilotImageForGuide(g);

  return (
    <>
      <p className="lead">{g.answer}</p>
      <Diagram key={g.slug} guide={g} />
      {pilotImg && (
        <figure
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            margin: "0.75rem 0 1.25rem",
            padding: "0.625rem 0.75rem",
            borderRadius: "10px",
            border: "1px solid var(--border, #e2ddd3)",
            background: "var(--surface-soft, #faf8f4)",
          }}
        >
          <img
            src={pilotImg.path}
            alt={pilotImg.alt}
            width={96}
            height={49}
            loading="lazy"
            style={{ borderRadius: "6px", flexShrink: 0, display: "block" }}
          />
          <figcaption style={{ fontSize: "0.875rem", color: "var(--muted, #57534e)", margin: 0 }}>
            Static diagram preview:{" "}
            <a href={pilotImg.path}>{pilotImg.title} (SVG)</a>
          </figcaption>
        </figure>
      )}
      {paragraphs.map((p, idx) => (
        <p key={p}>{renderParagraphWithLinks(p, contextualLinks, idx)}</p>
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
    </>
  );
}
