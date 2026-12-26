import { FlowoneEyebrow } from "./FlowoneEyebrow";

export function ArchFoundationIndex() {
  return (
    <section className="ap-section ap-bg-white" id="ap-foundation" aria-labelledby="ap-foundation-heading">
      <div className="ap-container">
        <div style={{ maxWidth: "760px", marginBottom: "2.5rem" }}>
          <FlowoneEyebrow badge="FOUNDATION" title="THE FINANCIAL FOUNDATION" />
          <h2 id="ap-foundation-heading" className="ap-h2">
            Build financial discipline into the way you work.
          </h2>
        </div>

        {/* Row 1: Financial visibility */}
        <article className="ap-foundation-row" id="ap-visibility">
          <div className="ap-foundation-copy">
            <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.4rem" }}>
              01 · FINANCIAL VISIBILITY
            </span>
            <h3 className="ap-h3">Know where you stand.</h3>
            <p className="ap-body" style={{ marginBottom: "1rem" }}>
              Bring receivables, payables, cash information and financial insights together to support better business
              decisions.
            </p>
            <a href="#ap-layers" className="ap-mono" style={{ fontSize: "0.78rem", color: "var(--ap-blue)", fontWeight: 600 }}>
              Explore Cash &amp; Banking →
            </a>
          </div>
          <div className="ap-foundation-viz">
            <div className="ap-panel" aria-label="Illustrative financial visibility overview">
              <div className="ap-kv-row">
                <span>Expected Receipts (Receivables)</span>
                <strong className="ap-mono">₹14,20,000</strong>
              </div>
              <div className="ap-kv-row">
                <span>Upcoming Payables</span>
                <strong className="ap-mono">₹6,85,000</strong>
              </div>
              <div className="ap-kv-row">
                <span>Illustrative Net Cash Position</span>
                <strong className="ap-mono" style={{ color: "var(--ap-blue)" }}>+₹7,35,000</strong>
              </div>
            </div>
          </div>
        </article>

        {/* Row 2: Receivables and collections (Flipped) */}
        <article className="ap-foundation-row is-flipped" id="ap-receivables">
          <div className="ap-foundation-copy">
            <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.4rem" }}>
              02 · RECEIVABLES &amp; COLLECTIONS
            </span>
            <h3 className="ap-h3">Stay ahead of customer payments.</h3>
            <p className="ap-body" style={{ marginBottom: "1rem" }}>
              Track outstanding invoices, coordinate collections and connect customer payment conversations.
            </p>
            <a href="#ap-layers" className="ap-mono" style={{ fontSize: "0.78rem", color: "var(--ap-blue)", fontWeight: 600 }}>
              Explore Customer-to-Cash →
            </a>
          </div>
          <div className="ap-foundation-viz">
            <div className="ap-panel" aria-label="Illustrative invoice lifecycle">
              <div className="ap-kv-row">
                <span className="ap-mono">INV-2041 · Issued</span>
                <span>Due in 3 days</span>
              </div>
              <div className="ap-kv-row">
                <span className="ap-mono">Follow-Up Channel</span>
                <span>WhatsApp Business &amp; Email</span>
              </div>
              <div className="ap-kv-row">
                <span className="ap-mono">Review State</span>
                <strong style={{ color: "var(--ap-blue)" }}>Pending Confirmation</strong>
              </div>
            </div>
          </div>
        </article>

        {/* Row 3: GST and compliance */}
        <article className="ap-foundation-row" id="ap-gst">
          <div className="ap-foundation-copy">
            <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.4rem" }}>
              03 · GST &amp; COMPLIANCE
            </span>
            <h3 className="ap-h3">Make GST less complicated.</h3>
            <p className="ap-body" style={{ marginBottom: "1rem" }}>
              Review GST reconciliation exceptions, input tax credit information and filing workflows within a more
              connected environment.
            </p>
            <a href="#ap-layers" className="ap-mono" style={{ fontSize: "0.78rem", color: "var(--ap-blue)", fontWeight: 600 }}>
              Explore GST Workflows →
            </a>
          </div>
          <div className="ap-foundation-viz">
            <div className="ap-panel" aria-label="Illustrative Books versus GSTR-2B comparison">
              <div className="ap-kv-row">
                <span>Matched Records (Books = GSTR-2B)</span>
                <strong className="ap-mono">42 Entries</strong>
              </div>
              <div className="ap-kv-row">
                <span>Exception Flagged (Bill #882)</span>
                <strong className="ap-mono" style={{ color: "#9A5B00" }}>Missing in 2B</strong>
              </div>
            </div>
          </div>
        </article>

        {/* Row 4: Procurement and expenses (Flipped) */}
        <article className="ap-foundation-row is-flipped" id="ap-procurement">
          <div className="ap-foundation-copy">
            <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.4rem" }}>
              04 · PROCUREMENT &amp; EXPENSES
            </span>
            <h3 className="ap-h3">Bring structure to business spending.</h3>
            <p className="ap-body" style={{ marginBottom: "1rem" }}>
              Connect procurement, vendor management, accounts payable and expense management.
            </p>
            <a href="#ap-layers" className="ap-mono" style={{ fontSize: "0.78rem", color: "var(--ap-blue)", fontWeight: 600 }}>
              Explore Procure-to-Pay →
            </a>
          </div>
          <div className="ap-foundation-viz">
            <div className="ap-panel" aria-label="Illustrative supplier transaction and review workflow">
              <div className="ap-kv-row">
                <span>01. Supplier Invoice Logged</span>
                <span className="ap-mono">PO-319 Linked</span>
              </div>
              <div className="ap-kv-row">
                <span>02. Finance &amp; Ops Review</span>
                <span className="ap-mono">Human Approval Gate</span>
              </div>
            </div>
          </div>
        </article>

        {/* Row 5: Document intelligence */}
        <article className="ap-foundation-row" id="ap-documents">
          <div className="ap-foundation-copy">
            <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.4rem" }}>
              05 · DOCUMENT INTELLIGENCE
            </span>
            <h3 className="ap-h3">Reduce repetitive document work.</h3>
            <p className="ap-body" style={{ marginBottom: "1rem" }}>
              Use AI-powered document intelligence to extract business information and support financial workflows.
            </p>
            <a href="#ap-intelligence" className="ap-mono" style={{ fontSize: "0.78rem", color: "var(--ap-blue)", fontWeight: 600 }}>
              Explore Document Intelligence →
            </a>
          </div>
          <div className="ap-foundation-viz">
            <div className="ap-panel" aria-label="Illustrative document extraction into structured fields">
              <div className="ap-kv-row">
                <span>Unstructured PDF / Statement</span>
                <span className="ap-mono">GSTIN + Line Items Extracted</span>
              </div>
              <div className="ap-kv-row">
                <span>Verification State</span>
                <strong className="ap-mono" style={{ color: "var(--ap-blue)" }}>Ready for Human Review</strong>
              </div>
            </div>
          </div>
        </article>

        {/* Row 6: AI-assisted finance (Flipped) */}
        <article className="ap-foundation-row is-flipped" id="ap-ai">
          <div className="ap-foundation-copy">
            <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-violet)", display: "block", marginBottom: "0.4rem" }}>
              06 · AI-ASSISTED FINANCE
            </span>
            <h3 className="ap-h3">Make your next decision with better context.</h3>
            <p className="ap-body" style={{ marginBottom: "1rem" }}>
              Use AI-assisted financial insights to investigate exceptions and support informed decisions.
            </p>
            <a href="#ap-intelligence" className="ap-mono" style={{ fontSize: "0.78rem", color: "var(--ap-violet)", fontWeight: 600 }}>
              Explore Finance Copilot →
            </a>
          </div>
          <div className="ap-foundation-viz">
            <div className="ap-panel" style={{ background: "var(--ap-lavender)" }} aria-label="Illustrative Finance Copilot scenario">
              <div className="ap-kv-row">
                <span>AI-Assisted Investigation</span>
                <span className="ap-mono" style={{ color: "var(--ap-violet)" }}>3 Overdue + 1 GST Exception</span>
              </div>
              <div className="ap-kv-row">
                <span>Execution Authority</span>
                <strong className="ap-mono">Human-Approved Action</strong>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
