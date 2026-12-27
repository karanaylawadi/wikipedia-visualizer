import Diagram from "@/field/Diagram";
import { visualExamples } from "@/field/visuals/examples";

export const metadata = {
  title: "Visual Primitives Preview",
  robots: { index: false, follow: false },
};

export default function VisualsPreviewPage() {
  return (
    <main className="reader">
      <div className="breadcrumb">
        <span className="pill-badge">Internal Preview · 8 Visual Types</span>
      </div>
      <h1>Scalable Visual Renderer</h1>
      <p className="lead">
        Data-driven SVG primitives for scaling Visualizer.wiki to 200+ guides
        without one-off component engineering.
      </p>
      {visualExamples.map((g) => (
        <section key={g.slug} style={{ marginTop: 36 }}>
          <h2>{g.title}</h2>
          <p>{g.answer}</p>
          <Diagram guide={g} />
        </section>
      ))}
    </main>
  );
}
