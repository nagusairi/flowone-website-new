import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface StartupsHeroA1Props {
  onTalkToTeam: () => void;
}

type HeroConcept = "conduit" | "stack" | "ripple";
type GrowthStage = "day1" | "growing" | "scale";

export function StartupsHeroA1({ onTalkToTeam }: StartupsHeroA1Props) {
  const [concept, setConcept] = useState<HeroConcept>("conduit");
  const [stage, setStage] = useState<GrowthStage>("scale");
  const [focusedPlane, setFocusedPlane] = useState<0 | 1 | 2>(2);

  const tier2Active = stage === "growing" || stage === "scale";
  const tier3Active = stage === "scale";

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
              className="sm-a1-hero-stage"
              role="region"
              aria-label="The Growth Architecture: interactive startup financial workflow concepts"
            >
              {/* Top Concept & Stage Header */}
              <div className="sm-a1-arch-bar">
                <span className="sm-arch-title">The Growth Architecture</span>
                <div className="sm-a1-concept-pills" role="tablist" aria-label="Hero visual concept">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={concept === "conduit"}
                    className={`sm-a1-cpill ${concept === "conduit" ? "is-active" : ""}`}
                    onClick={() => setConcept("conduit")}
                  >
                    Conduit
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={concept === "stack"}
                    className={`sm-a1-cpill ${concept === "stack" ? "is-active" : ""}`}
                    onClick={() => setConcept("stack")}
                  >
                    Layered
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={concept === "ripple"}
                    className={`sm-a1-cpill ${concept === "ripple" ? "is-active" : ""}`}
                    onClick={() => setConcept("ripple")}
                  >
                    Ripple
                  </button>
                </div>
              </div>

              {/* CONCEPT 1: 3-TIER SPATIAL CONDUIT + MERCURY DARK ANCHOR */}
              {concept === "conduit" && (
                <div className="sm-conduit-wrap">
                  <div className="sm-conduit-stages" role="group" aria-label="Select startup stage">
                    {(
                      [
                        { id: "day1", label: "Day 1: Core" },
                        { id: "growing", label: "Growing" },
                        { id: "scale", label: "At Scale" },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={stage === s.id}
                        className={`sm-stage-chip ${stage === s.id ? "is-active" : ""}`}
                        onClick={() => setStage(s.id)}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  {/* Tier 1: Invoices + Expenses */}
                  <div className="sm-conduit-tier">
                    <div className="sm-conduit-card is-lit">
                      <div className="sm-conduit-card-top">
                        <span className="sm-conduit-name">Invoices</span>
                        <span className="sm-status-pill is-blue">GST-Ready</span>
                      </div>
                      <span className="sm-conduit-meta">Structured billing &amp; dispatch</span>
                    </div>
                    <div className="sm-conduit-card is-lit">
                      <div className="sm-conduit-card-top">
                        <span className="sm-conduit-name">Expenses</span>
                        <span className="sm-status-pill is-blue">Organised</span>
                      </div>
                      <span className="sm-conduit-meta">Vendor bills &amp; spend capture</span>
                    </div>
                  </div>

                  {/* SVG Conduit Connectors 1 -> 2 */}
                  <svg
                    className={`sm-conduit-lines ${tier2Active ? "is-lit" : ""}`}
                    viewBox="0 0 400 28"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M100 0 V14 H100 V28" className="sm-conduit-path" />
                    <path d="M300 0 V14 H300 V28" className="sm-conduit-path" />
                    <path d="M100 14 H300" className="sm-conduit-path" />
                    <circle cx="100" cy="14" r="3" className="sm-conduit-dot" />
                    <circle cx="300" cy="14" r="3" className="sm-conduit-dot" />
                  </svg>

                  {/* Tier 2: Receivables + GST */}
                  <div className={`sm-conduit-tier ${tier2Active ? "" : "is-dimmed"}`}>
                    <div className={`sm-conduit-card ${tier2Active ? "is-lit" : ""}`}>
                      <div className="sm-conduit-card-top">
                        <span className="sm-conduit-name">Receivables</span>
                        <span className="sm-status-pill is-green">Tracked</span>
                      </div>
                      <span className="sm-conduit-meta">WhatsApp &amp; Email follow-ups</span>
                    </div>
                    <div className={`sm-conduit-card ${tier2Active ? "is-lit" : ""}`}>
                      <div className="sm-conduit-card-top">
                        <span className="sm-conduit-name">GST</span>
                        <span className="sm-status-pill is-amber">2B Review</span>
                      </div>
                      <span className="sm-conduit-meta">Books vs. GSTR-2B exceptions</span>
                    </div>
                  </div>

                  {/* SVG Conduit Connectors 2 -> 3 */}
                  <svg
                    className={`sm-conduit-lines ${tier3Active ? "is-lit" : ""}`}
                    viewBox="0 0 400 28"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M100 0 V14 H200 V28" className="sm-conduit-path" />
                    <path d="M300 0 V14 H200 V28" className="sm-conduit-path" />
                    <circle cx="200" cy="14" r="3" className="sm-conduit-dot" />
                  </svg>

                  {/* Tier 3: Mercury Dark Anchor (Cash Visibility + Workflow Approvals) */}
                  <div className={`sm-conduit-anchor ${tier3Active ? "is-lit" : "is-dimmed"}`}>
                    <div className="sm-conduit-anchor-main">
                      <div>
                        <span className="sm-a1-dark-label">Cash Visibility &amp; Workflow Approvals</span>
                        <strong className="sm-conduit-anchor-val">Receivables − Payables</strong>
                        <span className="sm-conduit-anchor-sub">
                          Email &amp; WhatsApp statement intake · Illustrative view
                        </span>
                      </div>
                      <svg width="88" height="32" viewBox="0 0 88 32" fill="none" aria-hidden="true">
                        <path
                          d="M2 26 L20 20 L38 22 L56 12 L72 14 L86 4"
                          stroke="#34D399"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div className="sm-conduit-anchor-bar">
                      <span className="sm-conduit-gate">Policy Check · Human Sign-off</span>
                      <span className="sm-mono" style={{ fontSize: "0.68rem", color: "#93C5FD" }}>
                        6 capabilities connected
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* CONCEPT 2: LAYERED TRANSACTION STACK (FUTRD EDITORIAL) */}
              {concept === "stack" && (
                <div className="sm-stack-wrap">
                  {[
                    {
                      idx: 0 as const,
                      tag: "LAYER 01 · FOUNDATION",
                      title: "Invoices & Expenses",
                      detail: "Structured customer billing and vendor bill capture from day one.",
                      pills: ["Invoices", "Expenses"],
                      dark: false,
                    },
                    {
                      idx: 1 as const,
                      tag: "LAYER 02 · CONNECTED FLOW",
                      title: "Receivables & GST Reconciliation",
                      detail: "Due-date reminders over WhatsApp/Email and Books vs. GSTR-2B review.",
                      pills: ["Receivables", "GST"],
                      dark: false,
                    },
                    {
                      idx: 2 as const,
                      tag: "LAYER 03 · CONTROL & CLARITY",
                      title: "Cash Visibility & Workflow Approvals",
                      detail: "Unified inflow/outflow overview with policy-checked human sign-off.",
                      pills: ["Cash visibility", "Workflow approvals"],
                      dark: true,
                    },
                  ].map((plane) => {
                    const isFocused = focusedPlane === plane.idx;
                    return (
                      <button
                        key={plane.tag}
                        type="button"
                        onClick={() => setFocusedPlane(plane.idx)}
                        className={`sm-stack-plane ${plane.dark ? "is-dark" : ""} ${isFocused ? "is-focused" : ""}`}
                        aria-pressed={isFocused}
                      >
                        <div className="sm-stack-plane-head">
                          <span className="sm-stack-tag">{plane.tag}</span>
                          <div className="sm-stack-pills">
                            {plane.pills.map((p) => (
                              <span key={p} className="sm-stack-pill">
                                {p}
                              </span>
                            ))}
                          </div>
                        </div>
                        <strong className="sm-stack-title">{plane.title}</strong>
                        <span className="sm-stack-detail">{plane.detail}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* CONCEPT 3: SINGLE-TRANSACTION RIPPLE TREE (STRIPE / LINEAR) */}
              {concept === "ripple" && (
                <div className="sm-ripple-wrap">
                  <div className="sm-ripple-trigger">
                    <span className="sm-pulse-dot" aria-hidden="true" />
                    <span className="sm-mono" style={{ fontSize: "0.74rem", fontWeight: 600 }}>
                      BUSINESS EVENT: INVOICE ISSUED OR BILL RECEIVED
                    </span>
                  </div>

                  <div className="sm-ripple-cols">
                    <div className="sm-ripple-track">
                      <span className="sm-ripple-track-label">INFLOW TRACK</span>
                      <div className="sm-ripple-node">
                        <strong>Invoices</strong>
                        <span>GST-compliant dispatch</span>
                      </div>
                      <div className="sm-ripple-node">
                        <strong>Receivables</strong>
                        <span>Due-date &amp; reminder flow</span>
                      </div>
                      <div className="sm-ripple-node is-accent">
                        <strong>Cash visibility</strong>
                        <span>Expected receipts view</span>
                      </div>
                    </div>

                    <div className="sm-ripple-track">
                      <span className="sm-ripple-track-label">SPEND &amp; COMPLIANCE</span>
                      <div className="sm-ripple-node">
                        <strong>Expenses</strong>
                        <span>Vendor &amp; PO capture</span>
                      </div>
                      <div className="sm-ripple-node">
                        <strong>GST</strong>
                        <span>Books vs. 2B exceptions</span>
                      </div>
                      <div className="sm-ripple-node is-accent">
                        <strong>Workflow approvals</strong>
                        <span>Policy &amp; human review</span>
                      </div>
                    </div>
                  </div>

                  <div className="sm-ripple-footer">
                    <span>Unified Operational Ledger</span>
                    <span>Illustrative flow</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
