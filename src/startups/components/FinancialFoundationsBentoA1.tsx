import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

const RECEIVABLE_BARS = [
  { month: "Jan", collected: "₹4,80,000", pending: "₹1,10,000", heightPct: 58 },
  { month: "Feb", collected: "₹6,20,000", pending: "₹95,000", heightPct: 74 },
  { month: "Mar", collected: "₹7,40,000", pending: "₹1,45,000", heightPct: 88 },
  { month: "Apr", collected: "₹5,90,000", pending: "₹80,000", heightPct: 68 },
  { month: "May", collected: "₹8,10,000", pending: "₹65,000", heightPct: 95 },
] as const;

export function FinancialFoundationsBentoA1() {
  const [activeBarIdx, setActiveBarIdx] = useState(2);
  const selectedBar = RECEIVABLE_BARS[activeBarIdx];

  return (
    <section
      className="sm-section sm-bg-soft"
      id="financial-foundations"
      aria-labelledby="foundations-heading"
    >
      <div className="sm-container">
        <div className="sm-section-head">
          <div className="sm-section-head-main">
            <FlowoneEyebrow badge="FOUNDATIONS" title="FINANCIAL FOUNDATIONS" />
            <h2 id="foundations-heading" className="sm-h2">
              Build financial discipline into the way you work.
            </h2>
          </div>
          <div className="sm-section-head-side">
            <p className="sm-body">
              Six connected capabilities structured by operational impact—starting with cash clarity and expanding into
              receivables, GST, procurement, document intelligence, and AI assistance.
            </p>
          </div>
        </div>

        <div className="sm-bento-grid">
          {/* Bento A — Cash visibility (Dark Focal Card + 4 Tinted Sparkline Tiles) */}
          <article className="sm-bento-card sm-bento-a" id="bento-cash">
            <div>
              <h3 className="sm-h3">Know where you stand.</h3>
              <p className="sm-body">
                Bring receivables, payables, cash information and financial insights together to support better
                business decisions.
              </p>
            </div>

            <div aria-label="Illustrative cash position overview">
              <div className="sm-a1-dark-card">
                <div>
                  <span className="sm-a1-dark-label">Net Cash Position (Illustrative)</span>
                  <span className="sm-a1-dark-value">₹7,35,000</span>
                  <span className="sm-a1-dark-delta">Receivables − Payables</span>
                </div>
                <svg width="116" height="36" viewBox="0 0 116 36" fill="none" aria-hidden="true">
                  <path
                    d="M2 30 L22 24 L42 26 L64 15 L86 18 L114 4"
                    stroke="#34D399"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2 30 L22 24 L42 26 L64 15 L86 18 L114 4 L114 35 L2 35 Z"
                    fill="rgba(52, 211, 153, 0.14)"
                  />
                </svg>
              </div>

              <div className="sm-a1-mini-grid">
                <div className="sm-a1-mini-tile is-ice">
                  <span className="sm-a1-mini-title">Expected Receipts</span>
                  <span className="sm-a1-mini-val">₹14,20,000</span>
                </div>
                <div className="sm-a1-mini-tile is-lavender">
                  <span className="sm-a1-mini-title">Upcoming Payables</span>
                  <span className="sm-a1-mini-val">₹6,85,000</span>
                </div>
                <div className="sm-a1-mini-tile is-mint">
                  <span className="sm-a1-mini-title">GST ITC Ready</span>
                  <span className="sm-a1-mini-val">42 Matched</span>
                </div>
                <div className="sm-a1-mini-tile is-slate">
                  <span className="sm-a1-mini-title">Statement Intake</span>
                  <span className="sm-a1-mini-val">Email + WhatsApp</span>
                </div>
              </div>

              <div className="sm-illustrative-note">
                <span>Source: Receivables + Payables + Statement Intake</span>
                <span>Illustrative figures</span>
              </div>
            </div>
          </article>

          {/* Bento B — Customer payments (Interactive Bar Chart + Dark Tooltip) */}
          <article className="sm-bento-card sm-bento-b" id="bento-receivables">
            <div>
              <h3 className="sm-h3">Stay ahead of receivables.</h3>
              <p className="sm-body">
                Track outstanding invoices, coordinate collections and keep customer payment conversations connected.
              </p>
            </div>

            <div className="sm-a1-chart-wrap" aria-label="Interactive receivables collection chart (Illustrative)">
              <div className="sm-a1-chart-head">
                <strong className="sm-mono" style={{ fontSize: "1.05rem" }}>
                  {selectedBar.collected}
                </strong>
                <span className="sm-mono" style={{ fontSize: "0.7rem", color: "var(--sm-muted)" }}>
                  Illustrative monthly view
                </span>
              </div>

              <div className="sm-a1-tooltip" aria-live="polite">
                <span>
                  {selectedBar.month} · Collected: <strong>{selectedBar.collected}</strong>
                </span>
                <span style={{ color: "#93C5FD" }}>Pending: {selectedBar.pending}</span>
              </div>

              <div className="sm-a1-bars" role="group" aria-label="Select month to inspect illustrative receivables">
                {RECEIVABLE_BARS.map((bar, idx) => (
                  <button
                    key={bar.month}
                    type="button"
                    className={`sm-a1-bar-btn ${idx === activeBarIdx ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveBarIdx(idx)}
                    onClick={() => setActiveBarIdx(idx)}
                    aria-pressed={idx === activeBarIdx}
                  >
                    <div className="sm-a1-bar-col" style={{ height: `${bar.heightPct}%` }} />
                    <span className="sm-a1-bar-label">{bar.month}</span>
                  </button>
                ))}
              </div>
            </div>
          </article>

          {/* Bento C — GST compliance */}
          <article className="sm-bento-card sm-bento-c" id="bento-gst">
            <div>
              <h3 className="sm-h3">Make GST less complicated.</h3>
              <p className="sm-body">
                Review GST reconciliation exceptions, input tax credit information and filing workflows in a more
                connected environment.
              </p>
            </div>
            <div className="sm-bento-viz" aria-label="Illustrative Books versus GSTR-2B comparison">
              <div className="sm-table-list">
                <div className="sm-table-row">
                  <span className="sm-mono">Matched Entries (Books = 2B)</span>
                  <span className="sm-status-pill is-green">42 Verified</span>
                </div>
                <div className="sm-table-row">
                  <span className="sm-mono">Supplier Bill #882</span>
                  <span className="sm-status-pill is-amber">Missing in GSTR-2B</span>
                </div>
              </div>
              <div className="sm-illustrative-note">
                <span>ITC Exception Queue</span>
                <span>Illustrative</span>
              </div>
            </div>
          </article>

          {/* Bento D — Procurement and expenses (Nested Mini-Cards) */}
          <article className="sm-bento-card sm-bento-d" id="bento-procurement">
            <div>
              <h3 className="sm-h3">Keep business spending organised.</h3>
              <p className="sm-body">
                Bring vendor management, procurement, accounts payable and expense management into your financial
                operations.
              </p>
            </div>

            <div className="sm-a1-nested-grid" aria-label="Illustrative supplier invoice and approval cards">
              <div className="sm-a1-nested-card">
                <span className="sm-a1-nested-icon">PO</span>
                <strong style={{ fontSize: "0.88rem" }}>Supplier Bill #319</strong>
                <span className="sm-mono" style={{ fontSize: "0.8rem", color: "var(--sm-muted)" }}>
                  ₹1,24,000
                </span>
                <span className="sm-status-pill is-blue">PO Linked</span>
              </div>
              <div className="sm-a1-nested-card">
                <span className="sm-a1-nested-icon">AP</span>
                <strong style={{ fontSize: "0.88rem" }}>Logistics Vendor</strong>
                <span className="sm-mono" style={{ fontSize: "0.8rem", color: "var(--sm-muted)" }}>
                  ₹48,500
                </span>
                <span className="sm-status-pill is-amber">Awaiting Approval</span>
              </div>
              <div className="sm-a1-nested-card">
                <span className="sm-a1-nested-icon">OK</span>
                <strong style={{ fontSize: "0.88rem" }}>Cloud &amp; Ops</strong>
                <span className="sm-mono" style={{ fontSize: "0.8rem", color: "var(--sm-muted)" }}>
                  ₹32,000
                </span>
                <span className="sm-status-pill is-green">Policy Checked</span>
              </div>
            </div>
          </article>

          {/* Bento E — Document intelligence */}
          <article className="sm-bento-card sm-bento-e" id="bento-documents">
            <div>
              <h3 className="sm-h3">Less manual document work.</h3>
              <p className="sm-body">
                Use AI-powered document intelligence to extract information from business documents and support
                financial workflows.
              </p>
            </div>
            <div className="sm-bento-viz" aria-label="Illustrative document extraction with review state">
              <div className="sm-table-list">
                <div className="sm-table-row">
                  <span className="sm-mono">Vendor GSTIN &amp; Line Items</span>
                  <span className="sm-status-pill is-blue">Extracted</span>
                </div>
                <div className="sm-table-row">
                  <span className="sm-mono">Tax Rate Variance Check</span>
                  <span className="sm-status-pill is-amber">Needs Review</span>
                </div>
              </div>
            </div>
          </article>

          {/* Bento F — AI assistance */}
          <article className="sm-bento-card sm-bento-f" id="bento-ai">
            <div>
              <h3 className="sm-h3">Give your finance team more intelligence.</h3>
              <p className="sm-body">
                Use AI-assisted insights to review financial information, identify exceptions and support informed
                decisions.
              </p>
            </div>
            <div className="sm-bento-viz" aria-label="Illustrative flowOne Finance Copilot card">
              <div className="sm-table-list">
                <div className="sm-table-row">
                  <span className="sm-mono">flowOne Finance Copilot</span>
                  <span className="sm-status-pill is-violet">AI-Assisted</span>
                </div>
                <div className="sm-table-row">
                  <span>3 overdue invoices &amp; 1 GST exception flagged for review.</span>
                  <span className="sm-status-pill is-blue">Human Sign-off</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
