"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SHOWCASE_SLIDES } from "@/data/case-studies";
import { cn } from "@/lib/utils";
import { useCaseStudyModal } from "./CaseStudyContext";

export function ShowcaseSlider() {
  const { openCaseStudy } = useCaseStudyModal();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const count = SHOWCASE_SLIDES.length;

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => goTo(index + 1), 5000);
    return () => window.clearInterval(id);
  }, [index, paused, goTo]);

  return (
    <div
      className="showcase-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Projects Slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? 0;
      }}
      onTouchEnd={(e) => {
        const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (Math.abs(diff) > 45) {
          goTo(diff < 0 ? index + 1 : index - 1);
        }
      }}
    >
      <div
        className="showcase-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SHOWCASE_SLIDES.map((slide) => (
          <div className="showcase-slide" key={slide.caseId}>
            <div className="showcase-content">
              <span
                className={cn(
                  "showcase-badge",
                  slide.badgeTone === "teal"
                    ? "showcase-badge--teal"
                    : "showcase-badge--blue",
                )}
              >
                {slide.badge}
              </span>
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
              <div className="showcase-stats">
                {slide.stats.map((s) => (
                  <div key={s.label}>
                    <strong>{s.val}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openCaseStudy(slide.caseId)}
              >
                View Full Case Study →
              </button>
            </div>

            <div className="showcase-visual">
              <div
                className={cn(
                  "showcase-device",
                  slide.deviceType === "desktop"
                    ? "showcase-device--desktop"
                    : "showcase-device--tablet",
                )}
              >
                <div className="mock-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="device-img-wrap">
                  <Image
                    src={slide.image.src}
                    alt={slide.image.alt}
                    width={slide.image.width}
                    height={slide.image.height}
                    className="device-img"
                    sizes="(max-width: 900px) 85vw, 35vw"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="showcase-dots" role="tablist" aria-label="Choose slide">
        {SHOWCASE_SLIDES.map((slide, i) => (
          <button
            key={slide.caseId}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}: ${slide.title}`}
            className={cn("showcase-dot", i === index && "is-active")}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      <div className="showcase-nav">
        <button
          type="button"
          className="showcase-btn"
          aria-label="Previous project slide"
          onClick={() => goTo(index - 1)}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="showcase-btn"
          aria-label="Next project slide"
          onClick={() => goTo(index + 1)}
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
