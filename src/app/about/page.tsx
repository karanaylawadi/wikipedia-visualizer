export const metadata = {
  title: "About and editorial standards",
  alternates: { canonical: "/about" },
};
export default function About() {
  return (
    <main className="reader">
      <article>
        <h1>About Visualizer.wiki</h1>
        <p>
          Visualizer.wiki is an independent project by Team Visualizer.wiki. We make
          small visual experiments for people who learn by seeing what changes.
        </p>
        <h2>How it works</h2>
        <p>
          Our guides pair original, AI-assisted explanations with interactive
          illustrations. Each guide links to its sources. Diagrams simplify
          scale and geometry to show one idea at a time.
        </p>
        <p>
          Topic searches show shortened excerpts from English Wikipedia.
          Optional AI details use Gemini and can contain errors. Check the
          original article and its references before relying on a claim.
        </p>
        <p>
          We’re independent of the Wikimedia Foundation. Wikipedia text is
          available under{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">
            CC BY-SA 4.0
          </a>
          . Images have their own credits and terms on their source pages.
        </p>
        <h2>Corrections</h2>
        <p>
          <a href="https://github.com/karanaylawadi/wikipedia-visualizer/issues">
            Report an error on GitHub
          </a>{" "}
          with the guide link and a source for the correction. Reports are
          public.
        </p>
      </article>
    </main>
  );
}
