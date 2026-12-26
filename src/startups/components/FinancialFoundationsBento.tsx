import { FlowoneEyebrow } from "./FlowoneEyebrow";

export function FinancialFoundationsBento() {
  return (
    <section
      className="sm-section sm-bg-white"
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
          {/* Bento A — Cash visibility (Wide) */}
          <article className="sm-bento-card sm-bento-a" id="bento-cash">
            <div>
              <h3 className="sm-h3">Know where you stand.</h3>
              <p className="sm-body">
                Bring receivables, payables, cash information and financial insights together to support better
                business decisions.
              </p>
            </div>
            <div className="sm-bento-viz" aria-label="Illustrative cash position overview">
              <div className="sm-table-list">
                <div className="sm-table-row">
                  <span>Expected Customer Receipts</span>
                  <strong className="sm-mono">₹14,20,000</strong>
                </div>
                <div className="sm-table-row">
                  <span>Upcoming Supplier Payables</span>
                  <strong className="sm-mono">₹6,85,000</strong>
                </div>
                <div className="sm-table-row">
                  <span>Projected Net Position</span>
                  <span className="sm-status-pill is-blue">+₹7,35,000 (Illustrative)</span>
                </div>
              </div>
              <div className="sm-illustrative-note">
                <span>Source: Receivables + Payables + Statement Intake</span>
                <span>Illustrative figures</span>
              </div>
            </div>
          </article>

          {/* Bento B — Customer payments */}
          <article className="sm-bento-card sm-bento-b" id="bento-receivables">
            <div>
              <h3 className="sm-h3">Stay ahead of receivables.</h3>
              <p className="sm-body">
                Track outstanding invoices, coordinate collections and keep customer payment conversations connected.
              </p>
            </div>
            <div className="sm-bento-viz" aria-label="Illustrative invoice timeline">
              <div className="sm-table-list">
                <div className="sm-table-row">
                  <span className="sm-mono">INV-2041 · Due 15 Jan</span>
                  <span className="sm-status-pill is-green">Issued</span>
                </div>
                <div className="sm-table-row">
                  <span className="sm-mono">Reminder · WhatsApp / Email</span>
                  <span className="sm-status-pill is-blue">Scheduled</span>
                </div>
                <div className="sm-table-row">
                  <span className="sm-mono">Collection Status</span>
                  <span className="sm-status-pill is-amber">Pending Review</span>
                </div>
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

          {/* Bento D — Procurement and expenses (Wide) */}
          <article className="sm-bento-card sm-bento-d" id="bento-procurement">
            <div>
              <h3 className="sm-h3">Keep business spending organised.</h3>
              <p className="sm-body">
                Bring vendor management, procurement, accounts payable and expense management into your financial
                operations.
              </p>
            </div>
            <div className="sm-bento-viz" aria-label="Illustrative supplier invoice and approval workflow">
              <div className="sm-table-list">
                <div className="sm-table-row">
                  <span className="sm-mono">01. Supplier Invoice Logged</span>
                  <span className="sm-status-pill is-blue">PO-319 Linked</span>
                </div>
                <div className="sm-table-row">
                  <span className="sm-mono">02. Finance &amp; Ops Review</span>
                  <span className="sm-status-pill is-amber">Awaiting Approval</span>
                </div>
                <div className="sm-table-row">
                  <span className="sm-mono">03. Scheduled for Settlement</span>
                  <span className="sm-status-pill is-green">Policy Checked</span>
                </div>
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
