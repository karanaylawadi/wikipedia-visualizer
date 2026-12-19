import Link from "next/link";
import { Print } from "./Art";
import { guides } from "./guides";
export function Cards({ ids }: { ids: number[] }) {
  return (
    <div className="cards">
      {ids.map((i) => {
        const g = guides[i];
        return (
          <Link key={g.slug} href={"/guide/" + g.slug}>
            <Print topic={g.topic} />
            <span className="label">{g.category}</span>
            <h3>{g.title}</h3>
          </Link>
        );
      })}
    </div>
  );
}
