"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const DURATION = 5;
const CIRCUMFERENCE = 113.097;

export function NotFoundCountdown() {
  const router = useRouter();
  const [remaining, setRemaining] = useState(DURATION);
  const [cancelled, setCancelled] = useState(false);

  useEffect(() => {
    if (cancelled) return;
    if (remaining <= 0) {
      router.replace("/");
      return;
    }
    const id = window.setTimeout(() => setRemaining((prev) => prev - 1), 1000);
    return () => window.clearTimeout(id);
  }, [remaining, cancelled, router]);

  const offset = CIRCUMFERENCE * (1 - remaining / DURATION);

  return (
    <div className="pnf-countdown" style={{ opacity: cancelled ? 0.72 : 1 }}>
      <svg
        className="pnf-ring"
        width="44"
        height="44"
        viewBox="0 0 44 44"
        aria-hidden="true"
      >
        <circle className="pnf-ring-track" cx="22" cy="22" r="18" />
        <circle
          className="pnf-ring-progress"
          cx="22"
          cy="22"
          r="18"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
        <text className="pnf-ring-num" x="22" y="26" textAnchor="middle">
          {remaining}
        </text>
      </svg>

      {cancelled ? (
        <p className="pnf-countdown-text" role="status" aria-live="polite">
          Automatic redirect cancelled — stay as long as you like.
        </p>
      ) : (
        <p className="pnf-countdown-text" role="status" aria-live="polite">
          Redirecting to <strong>Home</strong> in <strong>{remaining}</strong>s…
          <button type="button" className="pnf-cancel" onClick={() => setCancelled(true)}>
            Cancel
          </button>
        </p>
      )}
    </div>
  );
}
