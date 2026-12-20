"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="pnf-section">
      <div className="container">
        <div className="pnf-wrap">
          <p className="pnf-badge">Unexpected Error</p>
          <h1>Something went wrong</h1>
          <p className="lead">
            An unexpected issue occurred while rendering this page. You can try again or
            return to the homepage.
          </p>
          <div className="pnf-actions">
            <button type="button" className="btn btn-primary" onClick={reset}>
              Try Again
            </button>
            <Link href="/" className="btn btn-outline btn-outline--on-dark">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
