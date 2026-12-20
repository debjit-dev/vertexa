"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/data/home";
import { cn } from "@/lib/utils";

export function TestimonialsAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length),
      5000,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const handleMouseEnter = (idx: number) => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setActiveIndex(idx);
      setPaused(true);
    }
  };

  return (
    <div
      className="testimonial-options"
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {TESTIMONIALS.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            className={cn("option", isActive && "active")}
            style={{ "--option-accent": item.accent } as React.CSSProperties}
            aria-pressed={isActive}
            onClick={() => setActiveIndex(idx)}
            onMouseEnter={() => handleMouseEnter(idx)}
          >
            <div className="option-body">
              <span className="quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <span className="quote-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <p className="quote-text">{item.quote}</p>
            </div>

            <div className="option-label">
              <span className="quote-avatar" aria-hidden="true">
                {item.initials}
              </span>
              <span className="option-info">
                <span className="quote-author">{item.author}</span>
                <span className="quote-role">{item.role}</span>
              </span>
              <span className="option-chevron" aria-hidden="true">
                <ChevronDown size={18} />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
