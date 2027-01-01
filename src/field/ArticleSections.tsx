import Diagram from "@/field/Diagram";
import type { GuideFactItem, GuideWithVisual } from "@/field/visuals/types";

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

  return (
    <>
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
    </>
  );
}
