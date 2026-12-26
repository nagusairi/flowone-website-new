import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface StartupsHeroA1Props {
  onTalkToTeam: () => void;
}

type HeroConcept = "conduit" | "stack" | "ripple" | "rings" | "spine" | "matrix";
type GrowthStage = "day1" | "growing" | "scale";
type RingCapabilityId = "invoices" | "expenses" | "receivables" | "gst" | "cash" | "approvals";
type MomentId = "invoiced" | "vendor" | "close";

const RING_CAPABILITIES: Record<
  RingCapabilityId,
  { label: string; ring: string; detail: string; note: string }
> = {
  invoices: {
    label: "Invoices",
    ring: "INNER RING · DAY 1",
    detail: "Structured GST-ready billing and instant customer dispatch.",
    note: "Feeds Receivables automatically",
  },
  expenses: {
    label: "Expenses",
    ring: "INNER RING · DAY 1",
    detail: "Vendor bills, receipts, and team spend captured in one place.",
    note: "Feeds GST & Approvals",
  },
  receivables: {
    label: "Receivables",
    ring: "MIDDLE RING · GROWING",
    detail: "Track due dates and send polite reminders over WhatsApp & Email.",
    note: "Updates Cash Visibility",
  },
  gst: {
    label: "GST",
    ring: "MIDDLE RING · GROWING",
    detail: "Compare Books versus GSTR-2B and review missing-invoice exceptions.",
    note: "ITC Exception Queue",
  },
  cash: {
    label: "Cash visibility",
    ring: "OUTER RING · AT SCALE",
    detail: "Combine expected receipts, upcoming payables, and statement intake.",
    note: "Illustrative net position",
  },
  approvals: {
    label: "Workflow approvals",
    ring: "OUTER RING · AT SCALE",
    detail: "Policy-checked payment and expense routing with human sign-off.",
    note: "Human-in-the-loop gate",
  },
};

const MOMENTS: Record<
  MomentId,
  { label: string; active: RingCapabilityId[]; summary: string }
> = {
  invoiced: {
    label: "Customer Invoiced",
    active: ["invoices", "receivables", "cash"],
    summary: "Invoice issued → Receivable schedule created → Expected cash position updated.",
  },
  vendor: {
    label: "Vendor Bill Arrived",
    active: ["expenses", "gst", "approvals"],
    summary: "Expense logged → GSTR-2B match checked → Routed for human approval.",
  },
  close: {
    label: "Month-End Close",
    active: ["gst", "cash", "approvals"],
    summary: "GST exceptions reviewed → Statement intake reconciled → Close approved.",
  },
};

export function StartupsHeroA1({ onTalkToTeam }: StartupsHeroA1Props) {
  const [concept, setConcept] = useState<HeroConcept>(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search).get("heroConcept") as HeroConcept | null;
      if (p && ["conduit", "stack", "ripple", "rings", "spine", "matrix"].includes(p)) return p;
    }
    return "conduit";
  });
  const showConceptSwitcher = false; // Preserved in code; hidden visually per design decision
  const [stage, setStage] = useState<GrowthStage>("scale");
  const [focusedPlane, setFocusedPlane] = useState<0 | 1 | 2>(2);
  const [activeRingCap, setActiveRingCap] = useState<RingCapabilityId>("cash");
  const [activeSpineIdx, setActiveSpineIdx] = useState<number>(4);
  const [activeMoment, setActiveMoment] = useState<MomentId>("invoiced");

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
              {/* Top Stage Header (Concept switcher preserved in code, hidden visually) */}
              <div className="sm-a1-arch-bar">
                <span className="sm-arch-title">The Growth Architecture</span>
                <span className="sm-arch-badge">
                  {stage === "day1" ? "2 Core Layers" : stage === "growing" ? "4 Connected Layers" : "6 Connected Layers"}
                </span>
                {showConceptSwitcher && (
                  <div className="sm-a1-concept-pills" role="tablist" aria-label="Hero visual concept">
                    {(
                      [
                        { id: "conduit", label: "Conduit" },
                        { id: "stack", label: "Layered" },
                        { id: "ripple", label: "Ripple" },
                        { id: "rings", label: "Rings" },
                        { id: "spine", label: "Spine" },
                        { id: "matrix", label: "Moment" },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={concept === item.id}
                        className={`sm-a1-cpill ${concept === item.id ? "is-active" : ""}`}
                        onClick={() => setConcept(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* CONCEPT 1: 3-TIER SPATIAL CONDUIT + MERCURY DARK ANCHOR */}
              {concept === "conduit" && (
                <div className="sm-conduit-wrap">
                  <div className="sm-conduit-stages" role="group" aria-label="Select startup stage">
                    {(
                      [
                        { id: "day1", label: "01 · Day 1: Core" },
                        { id: "growing", label: "02 · Growing" },
                        { id: "scale", label: "03 · At Scale" },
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
                      <div className="sm-conduit-micro">
                        <span className="sm-mono">INV-2041</span>
                        <span className="sm-conduit-micro-bar">
                          <i style={{ width: "82%" }} />
                        </span>
                      </div>
                    </div>
                    <div className="sm-conduit-card is-lit">
                      <div className="sm-conduit-card-top">
                        <span className="sm-conduit-name">Expenses</span>
                        <span className="sm-status-pill is-blue">Organised</span>
                      </div>
                      <span className="sm-conduit-meta">Vendor bills &amp; spend capture</span>
                      <div className="sm-conduit-micro">
                        <span className="sm-mono">PO-319</span>
                        <span className="sm-conduit-micro-bar">
                          <i style={{ width: "68%" }} />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* SVG Conduit Connectors 1 -> 2 */}
                  <svg
                    className={`sm-conduit-lines ${tier2Active ? "is-lit" : ""}`}
                    viewBox="0 0 400 32"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M100 0 V16 H100 V32" className="sm-conduit-path" />
                    <path d="M300 0 V16 H300 V32" className="sm-conduit-path" />
                    <path d="M100 16 H300" className="sm-conduit-path" />
                    <path d="M100 0 V32" className="sm-conduit-flow" />
                    <path d="M300 0 V32" className="sm-conduit-flow" />
                    <circle cx="100" cy="16" r="3.5" className="sm-conduit-dot" />
                    <circle cx="300" cy="16" r="3.5" className="sm-conduit-dot" />
                  </svg>

                  {/* Tier 2: Receivables + GST */}
                  <div className={`sm-conduit-tier ${tier2Active ? "" : "is-dimmed"}`}>
                    <div className={`sm-conduit-card ${tier2Active ? "is-lit" : ""}`}>
                      <div className="sm-conduit-card-top">
                        <span className="sm-conduit-name">Receivables</span>
                        <span className="sm-status-pill is-green">Tracked</span>
                      </div>
                      <span className="sm-conduit-meta">WhatsApp &amp; Email follow-ups</span>
                      <div className="sm-conduit-micro">
                        <span className="sm-mono">3 Due</span>
                        <span className="sm-conduit-micro-bar is-green">
                          <i style={{ width: "74%" }} />
                        </span>
                      </div>
                    </div>
                    <div className={`sm-conduit-card ${tier2Active ? "is-lit" : ""}`}>
                      <div className="sm-conduit-card-top">
                        <span className="sm-conduit-name">GST</span>
                        <span className="sm-status-pill is-amber">2B Review</span>
                      </div>
                      <span className="sm-conduit-meta">Books vs. GSTR-2B exceptions</span>
                      <div className="sm-conduit-micro">
                        <span className="sm-mono">42 = 2B</span>
                        <span className="sm-conduit-micro-bar is-amber">
                          <i style={{ width: "90%" }} />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* SVG Conduit Connectors 2 -> 3 */}
                  <svg
                    className={`sm-conduit-lines ${tier3Active ? "is-lit" : ""}`}
                    viewBox="0 0 400 32"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M100 0 V16 H200 V32" className="sm-conduit-path" />
                    <path d="M300 0 V16 H200 V32" className="sm-conduit-path" />
                    <path d="M100 0 V16 H200 V32" className="sm-conduit-flow" />
                    <path d="M300 0 V16 H200 V32" className="sm-conduit-flow" />
                    <circle cx="200" cy="16" r="3.5" className="sm-conduit-dot" />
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
                      <svg width="104" height="38" viewBox="0 0 104 38" fill="none" aria-hidden="true">
                        <defs>
                          <linearGradient id="smHeroSparkFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#34D399" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M2 31 L22 24 L42 26 L62 15 L82 17 L102 5 L102 36 L2 36 Z"
                          fill="url(#smHeroSparkFill)"
                        />
                        <path
                          d="M2 31 L22 24 L42 26 L62 15 L82 17 L102 5"
                          stroke="#34D399"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <circle cx="102" cy="5" r="3" fill="#34D399" />
                      </svg>
                    </div>
                    <div className="sm-conduit-anchor-bar">
                      <span className="sm-conduit-gate">Policy Check · Human Sign-off</span>
                      <span className="sm-mono" style={{ fontSize: "0.68rem", color: "#93C5FD" }}>
                        <span className="sm-pulse-dot" aria-hidden="true" style={{ background: "#38BDF8" }} />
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

              {/* CONCEPT 4: CONCENTRIC GROWTH RINGS (ORBITAL DIAL) */}
              {concept === "rings" && (
                <div className="sm-rings-wrap">
                  <div className="sm-rings-canvas">
                    <svg className="sm-rings-svg" viewBox="0 0 320 220" aria-hidden="true">
                      <circle cx="160" cy="110" r="98" className="sm-ring-circle is-outer" />
                      <circle cx="160" cy="110" r="68" className="sm-ring-circle is-mid" />
                      <circle cx="160" cy="110" r="38" className="sm-ring-circle is-inner" />
                    </svg>

                    <div className="sm-ring-hub">flowOne</div>

                    {(
                      [
                        { id: "invoices", label: "Invoices", pos: "pos-in-left" },
                        { id: "expenses", label: "Expenses", pos: "pos-in-right" },
                        { id: "receivables", label: "Receivables", pos: "pos-mid-left" },
                        { id: "gst", label: "GST", pos: "pos-mid-right" },
                        { id: "cash", label: "Cash visibility", pos: "pos-out-top" },
                        { id: "approvals", label: "Workflow approvals", pos: "pos-out-bottom" },
                      ] as const
                    ).map((node) => (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveRingCap(node.id)}
                        aria-pressed={activeRingCap === node.id}
                        className={`sm-ring-node ${node.pos} ${activeRingCap === node.id ? "is-active" : ""}`}
                      >
                        {node.label}
                      </button>
                    ))}
                  </div>

                  <div className="sm-rings-inspector" aria-live="polite">
                    <div>
                      <span className="sm-a1-dark-label">{RING_CAPABILITIES[activeRingCap].ring}</span>
                      <strong className="sm-conduit-anchor-val">{RING_CAPABILITIES[activeRingCap].label}</strong>
                      <span className="sm-conduit-anchor-sub">{RING_CAPABILITIES[activeRingCap].detail}</span>
                    </div>
                    <span className="sm-conduit-gate">{RING_CAPABILITIES[activeRingCap].note}</span>
                  </div>
                </div>
              )}

              {/* CONCEPT 5: CHRONOLOGICAL OPERATING SPINE (MERCURY / LINEAR) */}
              {concept === "spine" && (
                <div className="sm-spine-wrap" role="list" aria-label="Operating spine capabilities">
                  {[
                    { title: "Invoices", badge: "GST-Ready Dispatch", tone: "is-blue" },
                    { title: "Receivables", badge: "WhatsApp / Email", tone: "is-green" },
                    { title: "Expenses", badge: "Vendor & PO Tag", tone: "is-blue" },
                    { title: "GST", badge: "Books vs. 2B", tone: "is-amber" },
                    { title: "Cash visibility", badge: "Sparkline", tone: "spark" },
                    { title: "Workflow approvals", badge: "Human Sign-off", tone: "is-violet" },
                  ].map((row, idx) => (
                    <button
                      key={row.title}
                      type="button"
                      role="listitem"
                      onMouseEnter={() => setActiveSpineIdx(idx)}
                      onClick={() => setActiveSpineIdx(idx)}
                      className={`sm-spine-row ${activeSpineIdx === idx ? "is-active" : ""}`}
                    >
                      <span className="sm-spine-dot" aria-hidden="true" />
                      <span className="sm-spine-title">{row.title}</span>
                      {row.tone === "spark" ? (
                        <svg width="64" height="20" viewBox="0 0 64 20" fill="none" aria-hidden="true">
                          <path d="M2 16 L16 12 L28 14 L44 6 L62 3" stroke="#185FA5" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                      ) : (
                        <span className={`sm-status-pill ${row.tone}`}>{row.badge}</span>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* CONCEPT 6: SIMULATE A STARTUP MOMENT (STRIPE STORYTELLING) */}
              {concept === "matrix" && (
                <div className="sm-matrix-wrap">
                  <div className="sm-conduit-stages" role="group" aria-label="Simulate a startup moment">
                    {(Object.keys(MOMENTS) as MomentId[]).map((mId) => (
                      <button
                        key={mId}
                        type="button"
                        aria-pressed={activeMoment === mId}
                        className={`sm-stage-chip ${activeMoment === mId ? "is-active" : ""}`}
                        onClick={() => setActiveMoment(mId)}
                      >
                        {MOMENTS[mId].label}
                      </button>
                    ))}
                  </div>

                  <div className="sm-matrix-grid">
                    {(
                      [
                        { id: "invoices", label: "Invoices", sub: "Billing" },
                        { id: "receivables", label: "Receivables", sub: "Collections" },
                        { id: "expenses", label: "Expenses", sub: "Payables" },
                        { id: "gst", label: "GST", sub: "2B Match" },
                        { id: "cash", label: "Cash visibility", sub: "Position" },
                        { id: "approvals", label: "Workflow approvals", sub: "Sign-off" },
                      ] as const
                    ).map((tile) => {
                      const lit = MOMENTS[activeMoment].active.includes(tile.id);
                      return (
                        <div key={tile.id} className={`sm-matrix-tile ${lit ? "is-lit" : "is-dim"}`}>
                          <span className="sm-matrix-sub">{tile.sub}</span>
                          <strong className="sm-matrix-label">{tile.label}</strong>
                        </div>
                      );
                    })}
                  </div>

                  <div className="sm-rings-inspector" aria-live="polite">
                    <div>
                      <span className="sm-a1-dark-label">CONNECTED PATH</span>
                      <span className="sm-conduit-anchor-sub" style={{ color: "#FFFFFF", fontSize: "0.82rem" }}>
                        {MOMENTS[activeMoment].summary}
                      </span>
                    </div>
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
