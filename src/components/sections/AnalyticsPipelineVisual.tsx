import { ArrowDown } from "lucide-react";

export function AnalyticsPipelineVisual() {
  return (
    <div className="ga-visual" aria-hidden="true">
      <div className="ga-flow">
        <div className="ga-globe">
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="32" cy="32" r="28" />
            <ellipse cx="32" cy="32" rx="28" ry="12" />
            <ellipse cx="32" cy="32" rx="12" ry="28" />
            <line x1="4" y1="32" x2="60" y2="32" />
          </svg>
          <span className="ga-pin ga-pin--1" />
          <span className="ga-pin ga-pin--2" />
          <span className="ga-pin ga-pin--3" />
        </div>

        <div className="ga-stream">
          <span />
          <span />
          <span />
        </div>

        <div className="ga-chart">
          <i style={{ height: "35%" }} />
          <i style={{ height: "62%", animationDelay: "0.15s" }} />
          <i style={{ height: "48%", animationDelay: "0.3s" }} />
          <i style={{ height: "80%", animationDelay: "0.45s" }} />
          <i style={{ height: "56%", animationDelay: "0.6s" }} />
        </div>
      </div>

      <div className="ga-arrow">
        <ArrowDown size={16} strokeWidth={2.2} />
      </div>

      <div className="ga-report">
        <div className="ga-report-head">
          <span className="ga-report-dot" />
          <span className="ga-report-dot" />
          <span className="ga-report-dot" />
          <span className="ga-report-title">Traffic Report</span>
          <span className="ga-report-badge">Live</span>
        </div>
        <div className="ga-report-line" style={{ width: "85%" }} />
        <div className="ga-report-line" style={{ width: "58%", marginBottom: 0 }} />
        <div className="ga-report-row">
          <div className="ga-report-donut" />
          <div className="ga-report-bars">
            <i style={{ height: "40%" }} />
            <i style={{ height: "75%" }} />
            <i style={{ height: "55%" }} />
            <i style={{ height: "90%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
