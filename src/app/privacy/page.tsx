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
          Our hosting providers process requests to serve and protect this
          site. Optional Google Analytics is off unless a deployment explicitly
          enables it, and then loads only after you allow it. The app sends
          broad page categories and fixed interaction names, not search terms,
          full paths, or referrer paths. These safe page details accompany
          interaction events as well as page views. Revoking consent
          immediately marks analytics as denied and stops app events. You can
          change your choice with Privacy choices. Google Analytics may use
          cookies after consent. See{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            Google’s data practices
          </a>{" "}
          and the{" "}
          <a href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy">
            Wikimedia privacy policy
          </a>
          .
        </p>
        <h2>Advertising</h2>
        <p>
          We intend to show ads through Google AdSense. When ads run, third-party
          vendors, including Google, use cookies to serve ads based on your prior
          visits to this website or other websites. Google’s use of advertising
          cookies enables it and its partners to serve ads to you based on your
          visits to this site and/or other sites on the Internet.
        </p>
        <p>
          You can opt out of personalised advertising in{" "}
          <a href="https://www.google.com/settings/ads">Google Ads Settings</a>,
          or opt out of some third-party vendors’ use of cookies for
          personalised advertising at{" "}
          <a href="https://www.aboutads.info/choices/">www.aboutads.info</a>.
          See{" "}
          <a href="https://policies.google.com/technologies/ads">
            how Google uses cookies in advertising
          </a>
          . In the European Economic Area, the UK and Switzerland, personalised
          ads will only be shown after you consent through a Google-certified
          consent tool.
        </p>
        <p>
          For questions, email{" "}
          <a href="mailto:contact@visualizer.wiki">contact@visualizer.wiki</a>{" "}
          or see <a href="/about">About & sources</a>. Avoid including sensitive
          personal information in emails.
        </p>
      </article>
    </main>
  );
}
