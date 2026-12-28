"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("CarePoint page error", error);
  }, [error]);

  return (
    <section className="statusPage" aria-labelledby="error-title">
      <div className="statusPage__card">
        <span className="statusPage__icon statusPage__icon--error" aria-hidden="true">
          <AlertTriangle />
        </span>
        <p className="statusPage__code">Something went wrong</p>
        <h1 id="error-title">We couldn’t load this page</h1>
        <p className="statusPage__description">
          Your account and clinic data are safe. Try loading the page again.
        </p>
        {error.digest && <p className="statusPage__digest">Reference: {error.digest}</p>}
        <button className="statusPage__action" type="button" onClick={() => reset()}>
          <RefreshCw aria-hidden="true" /> Try again
        </button>
      </div>
    </section>
  );
}
