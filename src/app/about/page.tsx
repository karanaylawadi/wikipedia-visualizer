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
        <h2>How we check guides</h2>
        <p>
          Guides are built from official and expert sources, such as NASA,
          NOAA and university pages. Wikipedia helps us find topics, but it is
          never a guide&rsquo;s main source. Every fact and FAQ answer is tied
          to one of the sources listed at the end of the guide.
        </p>
        <p>
          Before a guide goes live, automated checks confirm that each claim
          has a source, keep answers and paragraphs short, and block duplicate
          topics and titles. Each guide shows the date its content last
          changed, and we correct errors that readers report by email.
        </p>
        <h2>Wikipedia search</h2>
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
        <h2 id="contact">Contact and corrections</h2>
        <p>
          Email{" "}
          <a href="mailto:contact@visualizer.wiki">contact@visualizer.wiki</a>{" "}
          with questions, or with the guide link and a source for a correction.
          Please avoid including sensitive personal information.
        </p>
      </article>
    </main>
  );
}
