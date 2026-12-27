import Link from "next/link";
import { Print } from "./Art";
import { guides } from "./guides";

export function Cards({ ids }: { ids: number[] }) {
  return (
    <div className="cards">
      {ids.map((i) => {
        const g = guides[i];
        if (!g) return null;
        return (
          <Link key={g.slug} href={"/guide/" + g.slug} className="guide-card">
            <Print topic={g.topic} category={g.category} />
            <div className="guide-card-body">
              <span className="label">{g.category}</span>
              <h3>{g.title}</h3>
              <p className="guide-card-excerpt">{g.answer}</p>
              <span className="guide-card-cta">Explore guide →</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
