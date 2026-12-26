import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface ArchHeroProps {
  onTalkToTeam: () => void;
}

const ARCH_LAYERS = [
  {
    id: 0,
    tag: "LAYER 01",
    title: "Financial foundations",
    sub: "Invoicing, receivables, expenses and cash visibility.",
    state: "Core",
  },
  {
    id: 1,
    tag: "LAYER 02",
    title: "Connected operations",
    sub: "Procurement, vendor management, inventory and communication.",
    state: "Workflows",
  },
  {
    id: 2,
    tag: "LAYER 03",
    title: "Financial controls",
    sub: "GST compliance, reconciliation, workflows and approvals.",
    state: "Oversight",
  },
  {
    id: 3,
    tag: "LAYER 04",
    title: "Intelligence",
    sub: "AI-assisted insights, forecasting and decision support.",
    state: "Copilot",
  },
] as const;

const CHALLENGES = [
  {
    num: "01",
    title: "Outstanding invoices become harder to manage.",
    recordTitle: "AR & Collections Log",
    recordGap: "Manual follow-ups across email & WhatsApp",
  },
  {
    num: "02",
    title: "Supplier transactions and expenses multiply.",
    recordTitle: "Vendor & AP Folder",
    recordGap: "Unlinked bills & missed approval checks",
  },
  {
    num: "03",
    title: "Reconciliation and GST workflows require more attention.",
    recordTitle: "Books vs. GSTR-2B",
    recordGap: "Unmatched supplier entries before filing",
  },
  {
    num: "04",
    title: "Financial information becomes fragmented.",
    recordTitle: "Cash & Statement Records",
    recordGap: "Scattered PDFs instead of one position view",
  },
] as const;

export function ArchHeroAndChallenge({ onTalkToTeam }: ArchHeroProps) {
  const [activeLayer, setActiveLayer] = useState(3);
  const [activeChallenge, setActiveChallenge] = useState(0);

  return (
    <>
      {/* SECTION 01 — THE ARCHITECTURE OF GROWTH */}
      <section className="ap-hero" aria-labelledby="ap-hero-title">
        <div className="ap-container">
          <div className="ap-hero-grid">
            <div className="ap-hero-copy">
              <FlowoneEyebrow badge="STARTUPS" title="FLOWONE FOR STARTUPS" />
              <h1 id="ap-hero-title" className="ap-h1">
                Build your business.
                <br />
                <span className="ap-h1-accent">Not financial complexity.</span>
              </h1>
              <p className="ap-lead">
                Connect your finance, operations and compliance workflows from the beginning. Start with what your
                business needs today and introduce more capabilities as you grow.
              </p>
              <div className="ap-actions">
                <button type="button" className="ap-btn-primary" onClick={onTalkToTeam}>
                  <span>Talk to our team</span>
                  <span aria-hidden="true">↗</span>
                </button>
                <a href="#ap-foundation" className="ap-btn-secondary">
                  <span>Explore how flowOne works</span>
                </a>
              </div>
            </div>

            <div className="ap-hero-visual">
              <div
                className="ap-arch-canvas"
                role="region"
                aria-label="The Architecture of Growth: four interconnected conceptual layers"
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <span className="ap-mono" style={{ fontSize: "0.72rem", fontWeight: 600 }}>
                    THE ARCHITECTURE OF GROWTH
                  </span>
                  <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-blue)" }}>
                    Conceptual Structure
                  </span>
                </div>

                <div className="ap-iso-stack">
                  {ARCH_LAYERS.map((layer) => {
                    const isLit = layer.id <= activeLayer;
                    const isTop = layer.id === 3;
                    return (
                      <button
                        key={layer.tag}
                        type="button"
                        onClick={() => setActiveLayer(layer.id)}
                        aria-pressed={activeLayer === layer.id}
                        className={`ap-iso-slab ${isLit ? "is-active" : ""} ${isTop ? "is-top" : ""}`}
                      >
                        <span className="ap-iso-layer">{layer.tag}</span>
                        <div>
                          <span className="ap-iso-title">{layer.title}</span>
                          <span className="ap-iso-sub">{layer.sub}</span>
                        </div>
                        <span className="ap-mono" style={{ fontSize: "0.68rem" }}>
                          {layer.state}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="ap-hero-pillars" aria-label="Core architectural pillars">
            <div className="ap-hero-pillar">
              <span className="ap-pillar-kicker">FOUNDATION</span>
              <strong>Financial visibility</strong>
            </div>
            <div className="ap-hero-pillar">
              <span className="ap-pillar-kicker">STRUCTURE</span>
              <strong>Connected operations</strong>
            </div>
            <div className="ap-hero-pillar">
              <span className="ap-pillar-kicker">INTELLIGENCE</span>
              <strong>AI-assisted decisions</strong>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — THE CHALLENGE */}
      <section className="ap-section ap-bg-porcelain" id="ap-challenge" aria-labelledby="ap-challenge-heading">
        <div className="ap-container">
          <div style={{ maxWidth: "740px", marginBottom: "2.5rem" }}>
            <FlowoneEyebrow badge="CHALLENGE" title="THE CHALLENGE" />
            <h2 id="ap-challenge-heading" className="ap-h2">
              Growth shouldn&apos;t mean losing control.
            </h2>
            <p className="ap-lead">
              As customers, suppliers and transactions increase, disconnected financial processes can make it harder to
              maintain visibility and coordination.
            </p>
          </div>

          <div className="ap-split-12">
            <div className="ap-col-6" role="list" aria-label="Four operational challenges">
              {CHALLENGES.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  role="listitem"
                  onClick={() => setActiveChallenge(idx)}
                  onMouseEnter={() => setActiveChallenge(idx)}
                  className={`ap-index-row ${activeChallenge === idx ? "is-active" : ""}`}
                >
                  <span className="ap-index-num">{item.num}</span>
                  <span className="ap-index-title">{item.title}</span>
                  <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-blue)" }}>
                    {activeChallenge === idx ? "ACTIVE" : "INSPECT"}
                  </span>
                </button>
              ))}
            </div>

            <div className="ap-col-6">
              <div className="ap-records-grid" aria-label="Disconnected operational records diagram">
                {CHALLENGES.map((item, idx) => (
                  <div
                    key={item.num}
                    className={`ap-record-box ${activeChallenge === idx ? "is-highlighted" : ""}`}
                  >
                    <span className="ap-mono" style={{ fontSize: "0.68rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.35rem" }}>
                      RECORD {item.num} · MISSING LINK
                    </span>
                    <strong style={{ display: "block", fontSize: "0.95rem", marginBottom: "0.25rem" }}>
                      {item.recordTitle}
                    </strong>
                    <span className="ap-body" style={{ fontSize: "0.84rem" }}>
                      {item.recordGap}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
