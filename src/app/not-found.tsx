import Link from "next/link";
import { Search } from "@/field/Search";

export default function NotFound() {
  return (
    <main className="reader">
      <div className="empty-panel">
        <span className="pill-badge">404</span>
        <h1 style={{ marginTop: 12 }}>Page not found</h1>
        <p>
          We couldn’t find that page. Search for a Wikipedia topic below or
          browse our interactive visual guides.
        </p>
        <Search />
        <div className="home-actions" style={{ marginTop: 22 }}>
          <Link href="/featured" className="btn-secondary">
            Browse Visual Guides →
          </Link>
          <Link href="/" className="discovery-link">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
