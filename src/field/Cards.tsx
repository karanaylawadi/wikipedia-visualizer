import Link from "next/link";
import { Print } from "./Art";
import { guides } from "./guides";
import type { Explainer } from "./explainers";

export function Cards({
  ids,
  explainers = [],
}: {
  ids: number[];
  explainers?: Explainer[];
}) {
  return (
    <div className="cards">
      {ids.map((i) => {
        const g = guides[i];
        if (!g) return null;
        return (
          <Link key={g.slug} href={"/guide/" + g.slug} className="guide-card">
            <Print slug={g.slug} />
            <div className="guide-card-body">
              <span className="label">{g.category}</span>
              <h3>{g.title}</h3>
              <p className="guide-card-excerpt">{g.answer}</p>
              <span className="guide-card-cta">Explore guide →</span>
            </div>
          </Link>
        );
      })}
      {explainers.map((e) => (
        <Link key={e.slug} href={"/explained/" + e.slug} className="guide-card">
          <Print slug={e.slug} cover={e.cover} />
          <div className="guide-card-body">
            <span className="label">{e.category}</span>
            <h3>{e.title}</h3>
            <p className="guide-card-excerpt">{e.answer}</p>
            <span className="guide-card-cta">Read explainer →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
