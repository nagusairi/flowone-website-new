import { FlowoneEyebrow } from "./FlowoneEyebrow";

export function MomentumChapters() {
  return (
    <section className="me-section me-bg-white" id="momentum-chapters" aria-labelledby="chapters-heading">
      <div className="me-container">
        <div style={{ maxWidth: "780px", marginBottom: "clamp(2.5rem, 5vw, 4rem)" }}>
          <FlowoneEyebrow badge="FOUNDATIONS" title="FINANCIAL FOUNDATIONS IN MOTION" />
          <h2 id="chapters-heading" className="me-h2">
            Build financial discipline into the way you work.
          </h2>
        </div>

        {/* CHAPTER A — CASH AND RECEIVABLES */}
        <article className="me-chapter" aria-labelledby="chapter-a-heading">
          <div className="me-chapter-grid">
            <div className="me-chapter-copy">
              <span className="me-mono" style={{ fontSize: "0.75rem", color: "var(--me-blue)", display: "block", marginBottom: "0.5rem" }}>
                CHAPTER A · CASH &amp; RECEIVABLES
              </span>
              <h3 id="chapter-a-heading" className="me-h2" style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)" }}>
                Know where you stand. Know what needs attention.
              </h3>
              <p className="me-lead">
                Bring receivables, payables, cash information and financial insights together to support better
                business decisions.
              </p>
              <div className="me-cap-list">
                {["Customer-to-Cash", "Credit Management", "Collections", "Cash & Banking", "Forecasting"].map(
                  (cap) => (
                    <span key={cap} className="me-cap-pill">
                      {cap}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="me-chapter-visual">
              <div className="me-stage-surface" aria-label="Illustrative layered cash and receivables timeline">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <strong style={{ fontSize: "0.95rem" }}>Layered Cash &amp; Receivables Timeline</strong>
                  <span className="me-mono" style={{ fontSize: "0.7rem", color: "var(--me-muted)" }}>
                    Illustrative view
                  </span>
                </div>
                <div className="me-timeline-row">
                  <span className="me-mono" style={{ fontSize: "0.78rem", color: "var(--me-blue)" }}>INV-2041</span>
                  <span>Due in 3 days · WhatsApp &amp; Email follow-up ready</span>
                  <strong className="me-mono">₹1,85,000</strong>
                </div>
                <div className="me-timeline-row">
                  <span className="me-mono" style={{ fontSize: "0.78rem", color: "var(--me-blue)" }}>EXPECTED</span>
                  <span>Total open receivables scheduled for collection</span>
                  <strong className="me-mono">₹14,20,000</strong>
                </div>
                <div className="me-timeline-row">
                  <span className="me-mono" style={{ fontSize: "0.78rem", color: "var(--me-violet)" }}>STATEMENT</span>
                  <span>Email &amp; WhatsApp statement intake reconciled</span>
                  <strong className="me-mono" style={{ color: "var(--me-blue)" }}>+₹7,35,000 Net</strong>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* CHAPTER B — SPENDING AND COMPLIANCE (REVERSED) */}
        <article className="me-chapter is-reversed" aria-labelledby="chapter-b-heading">
          <div className="me-chapter-grid">
            <div className="me-chapter-copy">
              <span className="me-mono" style={{ fontSize: "0.75rem", color: "var(--me-blue)", display: "block", marginBottom: "0.5rem" }}>
                CHAPTER B · SPENDING &amp; COMPLIANCE
              </span>
              <h3 id="chapter-b-heading" className="me-h2" style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)" }}>
                Stay organised as your transactions multiply.
              </h3>
              <p className="me-lead">
                Connect vendor management, procurement, accounts payable, expense management and GST reconciliation
                workflows.
              </p>
              <div className="me-cap-list">
                {["Procure-to-Pay", "Accounts Payable", "Expense Management", "Vendor Management", "GST and Compliance"].map(
                  (cap) => (
                    <span key={cap} className="me-cap-pill">
                      {cap}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="me-chapter-visual">
              <div className="me-stage-surface" aria-label="Illustrative supplier invoice review and GST context">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <strong style={{ fontSize: "0.95rem" }}>Supplier Invoice Review Workflow</strong>
                  <span className="me-mono" style={{ fontSize: "0.7rem", color: "var(--me-muted)" }}>
                    Illustrative
                  </span>
                </div>
                <div className="me-review-steps">
                  <div className="me-review-step">
                    <div>
                      <strong style={{ display: "block", fontSize: "0.92rem" }}>01. Document Intelligence</strong>
                      <span className="me-body" style={{ fontSize: "0.85rem" }}>
                        Vendor GSTIN, invoice number, and tax lines extracted for review
                      </span>
                    </div>
                    <span className="me-cap-pill">Extracted</span>
                  </div>
                  <div className="me-review-step is-highlight">
                    <div>
                      <strong style={{ display: "block", fontSize: "0.92rem" }}>02. Books vs. GSTR-2B Check</strong>
                      <span className="me-body" style={{ fontSize: "0.85rem" }}>
                        Bill #882 flagged as missing in GSTR-2B before ITC claim
                      </span>
                    </div>
                    <span className="me-cap-pill" style={{ borderColor: "var(--me-blue)", color: "var(--me-blue)" }}>
                      Exception Review
                    </span>
                  </div>
                  <div className="me-review-step">
                    <div>
                      <strong style={{ display: "block", fontSize: "0.92rem" }}>03. Finance Team Sign-Off</strong>
                      <span className="me-body" style={{ fontSize: "0.85rem" }}>
                        Human reviewer confirms approval before accounting posting
                      </span>
                    </div>
                    <span className="me-cap-pill">Human Review</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* CHAPTER C — INTELLIGENCE AND COORDINATION */}
        <article className="me-chapter" aria-labelledby="chapter-c-heading">
          <div className="me-chapter-grid">
            <div className="me-chapter-copy">
              <span className="me-mono" style={{ fontSize: "0.75rem", color: "var(--me-violet)", display: "block", marginBottom: "0.5rem" }}>
                CHAPTER C · INTELLIGENCE &amp; COORDINATION
              </span>
              <h3 id="chapter-c-heading" className="me-h2" style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)" }}>
                Give your lean finance team more intelligence.
              </h3>
              <p className="me-lead">
                Use AI-assisted insights, document intelligence and connected workflows to support financial decisions
                and day-to-day coordination.
              </p>
              <div className="me-cap-list">
                {["flowOne Finance Copilot", "Document Intelligence", "Workflow Automation", "flowOne Connect", "Reporting and Analytics"].map(
                  (cap) => (
                    <span key={cap} className="me-cap-pill">
                      {cap}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="me-chapter-visual">
              <div className="me-stage-surface" style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F0EEFF 100%)" }}>
                <span className="me-mono" style={{ fontSize: "0.72rem", color: "var(--me-violet)", display: "block", marginBottom: "0.6rem" }}>
                  AI-ASSISTED REVIEW · HUMAN OVERSIGHT REQUIRED
                </span>
                <h4 className="me-h3">3 receivables &amp; 1 GST exception surfaced for today&apos;s review</h4>
                <p className="me-body" style={{ marginBottom: "1rem" }}>
                  Copilot prepares the supporting invoice history and suggests a follow-up summary. Your finance team
                  decides what to approve and send.
                </p>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <span className="me-cap-pill" style={{ borderColor: "var(--me-violet)", color: "var(--me-violet)" }}>
                    AI Suggestion: Draft reminder
                  </span>
                  <span className="me-cap-pill" style={{ background: "#101828", color: "#FFFFFF", borderColor: "#101828" }}>
                    Finance Team: Final Approval
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
