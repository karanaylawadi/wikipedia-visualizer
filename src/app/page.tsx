import Link from "next/link";
import { Search } from "@/field/Search";
import { Landscape } from "@/field/Art";
import { Cards } from "@/field/Cards";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <h1>
            Stay <em>curious.</em>
          </h1>
          <p>Explore Wikipedia in a few lines, or try a visual guide.</p>
          <Search />
          <div className="try">
            Try{" "}
            {["Black holes", "Marie Curie", "Dinosaurs"].map((t) => (
              <Link key={t} href={"/results?topic=" + encodeURIComponent(t)}>
                {t}
              </Link>
            ))}
          </div>
        </div>
        <Landscape />
      </section>
      <section className="shelf">
        <div className="row">
          <h2>Visual guides</h2>
          <Link href="/featured">View all →</Link>
        </div>
        <Cards ids={[1, 0, 2, 3]} />
      </section>
    </main>
  );
}
