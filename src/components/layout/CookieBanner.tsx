"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { safeGetStorage, safeSetStorage } from "@/lib/utils";

const CONSENT_KEY = "vx-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = safeGetStorage(CONSENT_KEY);
    let timerId = 0;

    if (!saved) {
      timerId = window.setTimeout(() => setVisible(true), 1100);
    }

    const onOpen = () => setVisible(true);
    window.addEventListener("vx:open-cookie-banner", onOpen);

    return () => {
      if (timerId) window.clearTimeout(timerId);
      window.removeEventListener("vx:open-cookie-banner", onOpen);
    };
  }, []);

  const choose = (value: "all" | "essential") => {
    safeSetStorage(CONSENT_KEY, value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner" role="region" aria-label="Cookie Preferences">
      <div>
        <h4>Privacy &amp; Cookie Preferences</h4>
        <p>
          We use lightweight, non-tracking cookies to remember your display preferences
          and guarantee lightning-fast performance across devices. No surveillance or
          third-party ad networks.
        </p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn-accept" onClick={() => choose("all")}>
          Accept All
        </button>
        <button
          type="button"
          className="cookie-btn-decline"
          onClick={() => choose("essential")}
        >
          Essential Only
        </button>
        <Link href="/privacy-policy" className="cookie-learn">
          Learn more
        </Link>
      </div>
    </div>
  );
}
