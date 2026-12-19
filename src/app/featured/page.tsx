import { Cards } from "@/field/Cards";
import { guides } from "@/field/guides";
export const metadata = {
  title: "Interactive science guides",
  alternates: { canonical: "/featured" },
  description:
    "Compare moon phases, tides and other everyday science with short illustrated guides.",
};
export default function Featured() {
  return (
    <main className="library">
      <h1>Visual guides</h1>
      <p>Pick a question. Change one thing and see what happens.</p>
      <Cards ids={guides.map((_, i) => i)} />
    </main>
  );
}
