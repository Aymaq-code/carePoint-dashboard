import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="statusPage" aria-labelledby="not-found-title">
      <div className="statusPage__card">
        <span className="statusPage__icon statusPage__icon--info" aria-hidden="true">
          <SearchX />
        </span>
        <p className="statusPage__code">404 · Page not found</p>
        <h1 id="not-found-title">We couldn’t find that page</h1>
        <p className="statusPage__description">
          The link may be outdated, or the page may have moved. Head back to your clinic dashboard.
        </p>
        <Link className="statusPage__action" href="/">
          <ArrowLeft aria-hidden="true" /> Back to dashboard
        </Link>
      </div>
    </section>
  );
}
