"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CASE_STUDIES, type CaseStudyId } from "@/data/case-studies";

interface CaseStudyContextValue {
  openCaseStudy: (id: CaseStudyId) => void;
}

const CaseStudyContext = createContext<CaseStudyContextValue | null>(null);

export function useCaseStudyModal(): CaseStudyContextValue {
  const ctx = useContext(CaseStudyContext);
  if (!ctx) {
    throw new Error("useCaseStudyModal must be used inside CaseStudyProvider");
  }
  return ctx;
}

export function CaseStudyProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<CaseStudyId | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openCaseStudy = useCallback((id: CaseStudyId) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setActiveId(id);
  }, []);

  const close = useCallback(() => {
    setActiveId(null);
    window.setTimeout(() => {
      lastFocusedRef.current?.focus();
    }, 0);
  }, []);

  useEffect(() => {
    if (!activeId) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeId, close]);

  const active = activeId ? CASE_STUDIES[activeId] : null;

  return (
    <CaseStudyContext.Provider value={{ openCaseStudy }}>
      {children}

      {active && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="modal-dialog">
            <button
              ref={closeRef}
              type="button"
              className="modal-close"
              aria-label="Close case study"
              onClick={close}
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="modal-hero-image">
              <Image
                src={active.image.src}
                alt={active.image.alt}
                width={active.image.width}
                height={active.image.height}
                sizes="(max-width: 768px) 92vw, 48rem"
              />
              <span className="modal-hero-badge">{active.industry}</span>
            </div>

            <div className="modal-tag-row">
              {active.tags.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </div>

            <h2 id="case-study-modal-title">{active.title}</h2>

            <div className="modal-meta">
              <span>
                <strong>Client:</strong> {active.client}
              </span>
              <span>
                <strong>Industry:</strong> {active.industry}
              </span>
              <span>
                <strong>Service:</strong> {active.service}
              </span>
            </div>

            <div className="modal-metrics">
              {active.metrics.map((m) => (
                <div key={m.label}>
                  <strong>{m.val}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="modal-narrative">
              <div className="modal-card">
                <h4>01. Challenge</h4>
                <p>{active.challenge}</p>
              </div>
              <div className="modal-card">
                <h4>02. Vertexa Solution</h4>
                <p>{active.solution}</p>
              </div>
              <div className="modal-card">
                <h4>03. Measurable Result</h4>
                <p>{active.result}</p>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={close}>
                Close Window
              </button>
              <Link
                href={`/contact?service=${encodeURIComponent(active.service)}`}
                className="btn btn-primary"
                onClick={close}
              >
                Start a Similar Project →
              </Link>
            </div>
          </div>
        </div>
      )}
    </CaseStudyContext.Provider>
  );
}
