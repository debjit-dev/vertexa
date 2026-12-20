"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypedTextProps {
  text: string;
  speedMs?: number;
  wordPauseMs?: number;
  className?: string;
}

export function TypedText({
  text,
  speedMs = 42,
  wordPauseMs = 0,
  className,
}: TypedTextProps) {
  const [displayed, setDisplayed] = useState(text);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let cancelled = false;
    let timerId = 0;

    const enableAnimation = () => {
      setReduced(false);
    };
    const startRaf = window.requestAnimationFrame(enableAnimation);

    const runCycle = () => {
      let i = 0;
      setDisplayed("");

      const step = () => {
        if (cancelled) return;
        const ch = text[i] ?? "";
        i += 1;
        setDisplayed(text.slice(0, i));

        if (i < text.length) {
          const pause =
            ch === " " && wordPauseMs > 0
              ? wordPauseMs
              : /[.!?]/.test(ch)
                ? 340
                : /[,—]/.test(ch)
                  ? 200
                  : speedMs;
          timerId = window.setTimeout(step, pause);
        } else {
          timerId = window.setTimeout(runCycle, 6000);
        }
      };

      timerId = window.setTimeout(step, 350);
    };

    // Keep full copy readable on initial paint (better UX + LCP),
    // then begin the subtle retype loop after a comfortable pause.
    timerId = window.setTimeout(runCycle, 5000);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(startRaf);
      window.clearTimeout(timerId);
    };
  }, [text, speedMs, wordPauseMs]);

  return (
    <span className={cn("relative inline-block", className)}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true" className="relative inline-block">
        <span className="invisible select-none">{text}</span>
        <span className="typed-text absolute inset-0">
          {reduced ? text : displayed}
          {!reduced && <span className="typed-cursor" aria-hidden="true" />}
        </span>
      </span>
    </span>
  );
}
