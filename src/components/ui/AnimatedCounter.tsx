"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  fallback: string;
}

export function AnimatedCounter({ target, suffix = "", fallback }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(fallback);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const isFloat = String(target).includes(".");
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          const duration = 1400;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const val = eased * target;
            setDisplay((isFloat ? val.toFixed(1) : String(Math.floor(val))) + suffix);
            if (progress < 1) {
              rafId = window.requestAnimationFrame(step);
            } else {
              setDisplay(fallback);
            }
          };

          rafId = window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, suffix, fallback]);

  return <span ref={ref}>{display}</span>;
}
