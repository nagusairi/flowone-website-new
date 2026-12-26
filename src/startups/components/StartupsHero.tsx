import { useEffect, useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface StartupsHeroProps {
  onTalkToTeam: () => void;
}

const GROWTH_NODES = [
  { id: "invoices", step: "01", label: "Invoices", sub: "Structured billing & GST-ready dispatch", state: "Foundation" },
  { id: "receivables", step: "02", label: "Receivables", sub: "Due-date tracking & payment follow-ups", state: "Connected" },
  { id: "expenses", step: "03", label: "Expenses", sub: "Vendor bills & spend categorisation", state: "Organised" },
  { id: "gst", step: "04", label: "GST", sub: "Books vs. GSTR-2B exception review", state: "Reconciled" },
  { id: "cash", step: "05", label: "Cash visibility", sub: "Expected receipts & upcoming payables", state: "Visible" },
  { id: "approvals", step: "06", label: "Workflow approvals", sub: "Policy checks & human sign-off", state: "Governed" },
] as const;

export function StartupsHero({ onTalkToTeam }: StartupsHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GROWTH_NODES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="sm-hero" aria-labelledby="startups-hero-title">
      <div className="sm-container">
        <div className="sm-hero-grid">
          <div className="sm-hero-copy">
            <FlowoneEyebrow badge="STARTUPS" title="FLOWONE FOR STARTUPS" />

            <h1 id="startups-hero-title" className="sm-h1">
              Build your business.
              <br />
              Not financial complexity.
            </h1>

            <p className="sm-lead">
              Connect your finance, operations and compliance workflows from the beginning. Start with what your
              business needs today and introduce more capabilities as you grow.
            </p>

            <div className="sm-actions">
              <button type="button" className="sm-btn-primary" onClick={onTalkToTeam}>
                <span>Talk to our team</span>
                <span aria-hidden="true">→</span>
              </button>
              <a href="#financial-foundations" className="sm-btn-secondary">
                <span>Explore how flowOne works</span>
              </a>
            </div>

            <div className="sm-hero-notes" aria-label="Platform highlights">
              <span className="sm-hero-note-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M13.333 4 6 11.333 2.667 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Modular adoption as you grow</span>
              </span>
              <span className="sm-hero-note-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M13.333 4 6 11.333 2.667 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Works alongside Tally, Zoho &amp; SAP</span>
              </span>
              <span className="sm-hero-note-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M13.333 4 6 11.333 2.667 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Built for Indian GST &amp; operations</span>
              </span>
            </div>
          </div>

          <div className="sm-hero-visual">
            <div
              className="sm-arch-panel"
              role="region"
              aria-label="The Growth Architecture: progressive financial capabilities connecting as a startup grows"
            >
              <div className="sm-arch-header">
                <span className="sm-arch-title">The Growth Architecture</span>
                <span className="sm-arch-badge">6 Connected Layers</span>
              </div>

              <div className="sm-arch-nodes">
                {GROWTH_NODES.map((node, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={node.id}
                      className={`sm-arch-node ${isActive ? "is-active" : ""}`}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <span className="sm-arch-step">{node.step}</span>
                      <div>
                        <span className="sm-arch-node-label">{node.label}</span>
                        <span className="sm-arch-node-sub">{node.sub}</span>
                      </div>
                      <span className="sm-arch-node-state">{node.state}</span>
                    </div>
                  );
                })}
              </div>

              <div className="sm-arch-footer">
                <span>
                  <span className="sm-pulse-dot" aria-hidden="true" />
                  Illustrative workflow progression
                </span>
                <span>Start lean · Expand anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
