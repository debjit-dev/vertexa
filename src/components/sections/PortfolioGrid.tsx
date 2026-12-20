"use client";

import Image from "next/image";
import { Info } from "lucide-react";
import { useState } from "react";
import {
  CASE_STUDIES,
  CASE_STUDY_LIST,
  PORTFOLIO_FILTERS,
  type CaseStudyId,
  type PortfolioFilterKey,
} from "@/data/case-studies";
import { useCaseStudyModal } from "./CaseStudyContext";

interface PortfolioCardGridProps {
  ids?: readonly CaseStudyId[];
  columns?: 2 | 3;
  compact?: boolean;
  showFilters?: boolean;
}

export function PortfolioCardGrid({
  ids,
  columns = 3,
  compact = false,
  showFilters = false,
}: PortfolioCardGridProps) {
  const { openCaseStudy } = useCaseStudyModal();
  const [filter, setFilter] = useState<PortfolioFilterKey>("all");

  const baseItems = ids ? ids.map((id) => CASE_STUDIES[id]) : CASE_STUDY_LIST;

  const items =
    showFilters && filter !== "all"
      ? baseItems.filter((item) => item.filterCategories.includes(filter))
      : baseItems;

  return (
    <>
      {showFilters && (
        <>
          <div
            className="filter-bar"
            role="group"
            aria-label="Filter portfolio by service"
          >
            {PORTFOLIO_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className="filter-btn"
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <p
            style={{
              fontSize: "0.9rem",
              color: "var(--text-accent)",
              margin: "0 0 1.75rem",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "0.45rem",
            }}
          >
            <Info size={16} aria-hidden="true" />
            <span>
              Click any case study card below to view the Challenge → Solution → Result
              breakdown and verified metrics.
            </span>
          </p>
        </>
      )}

      <div className={columns === 2 ? "grid grid-2" : "grid grid-3"}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="card portfolio-card"
            aria-haspopup="dialog"
            onClick={() => openCaseStudy(item.id)}
          >
            <div className="portfolio-thumb">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes={
                  columns === 2
                    ? "(max-width: 767px) 100vw, 48vw"
                    : "(max-width: 767px) 100vw, (max-width: 1023px) 48vw, 31vw"
                }
              />
              <span className="thumb-glass-badge">{item.glassBadge}</span>
            </div>

            <div className="portfolio-body">
              <div className="portfolio-tags">
                {(compact ? item.cardTags.slice(0, 2) : item.cardTags).map((tag) => (
                  <span key={tag} className="badge">
                    {tag}
                  </span>
                ))}
              </div>
              <h3>{item.title}</h3>
              {!compact && <p>{item.cardSummary}</p>}
              {compact ? (
                <p className="portfolio-result">{item.resultPill}</p>
              ) : (
                <div className="result-pill">{item.resultPill}</div>
              )}
            </div>
          </button>
        ))}
      </div>
    </>
  );
}
