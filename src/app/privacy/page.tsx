export const metadata = {
  title: "Privacy",
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return (
    <main className="reader">
      <article>
        <h1>Privacy</h1>
        <p>
          Search terms and typed prefixes go through our server to Wikipedia.
          Topic names may appear in URLs, browser history, caches and hosting
          logs. Avoid entering private information.
        </p>
        <p>
          Choosing “Explore with AI” sends the article title and source material
          for processing by Google Gemini. Reading a visual guide requires no AI
          request.
        </p>
        <p>
          Our hosting provider Vercel processes requests to serve and protect
          this site. When Google Analytics is configured, it can collect page
          visits, device information and usage data using cookies. See{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            Google’s data practices
          </a>{" "}
          and the{" "}
          <a href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy">
            Wikimedia privacy policy
          </a>
          .
        </p>
        <p>
          For questions, see <a href="/about">About & sources</a>. Keep personal
          details out of public issues.
        </p>
      </article>
    </main>
  );
}
