import Directory from "@/field/Directory";

export const metadata = {
  title: "Interactive science guides",
  alternates: { canonical: "/featured" },
  description:
    "Compare moon phases, tides and other everyday science with short illustrated guides.",
};

export default function Featured() {
  return (
    <main className="library">
      <header className="library-header">
        <span className="pill-badge">Directory</span>
        <h1 style={{ marginTop: 12 }}>Visual guides</h1>
        <p>
          Pick a question, change one variable, and see what happens. Every
          guide pairs a concise explanation with real sources.
        </p>
      </header>
      <Directory />
    </main>
  );
}
