import { FlowoneEyebrow } from "./FlowoneEyebrow";

export function StartupChallenges() {
  return (
    <section className="sm-section sm-bg-porcelain" id="startup-challenges" aria-labelledby="challenges-heading">
      <div className="sm-container">
        <div className="sm-section-head">
          <div className="sm-section-head-main">
            <FlowoneEyebrow badge="CHALLENGES" title="THE STARTUP CHALLENGE" />
            <h2 id="challenges-heading" className="sm-h2">
              Growth brings complexity. It doesn&apos;t have to bring chaos.
            </h2>
          </div>
          <div className="sm-section-head-side">
            <p className="sm-lead">
              As your business grows, customers, suppliers, transactions and compliance responsibilities grow with it.
              Disconnected tools and manual follow-ups can make it harder to keep track of everything.
            </p>
          </div>
        </div>

        <div className="sm-challenges-grid">
          <article className="sm-challenge-card">
            <div>
              <h3 className="sm-h3">Cash visibility becomes fragmented.</h3>
              <p className="sm-body">
                Invoicing, vendor bills, and statement updates sit in separate places, making it harder to see what is
                coming in versus what is due.
              </p>
            </div>
            <div className="sm-mini-viz" aria-label="Illustrative fragmented cash sources">
              <div className="sm-viz-row">
                <span>Receivables Sheet</span>
                <span>Payables Folder</span>
                <span>Bank PDFs</span>
              </div>
              <div className="sm-viz-bars" aria-hidden="true">
                <div className="sm-viz-bar" style={{ height: "55%" }} />
                <div className="sm-viz-bar" style={{ height: "85%" }} />
                <div className="sm-viz-bar is-accent" style={{ height: "40%" }} />
                <div className="sm-viz-bar" style={{ height: "70%" }} />
              </div>
            </div>
          </article>

          <article className="sm-challenge-card">
            <div>
              <h3 className="sm-h3">Customer payments require more follow-ups.</h3>
              <p className="sm-body">
                As invoice volume increases, tracking due dates, partial payments, and reminders across email and
                WhatsApp takes recurring manual effort.
              </p>
            </div>
            <div className="sm-mini-viz" aria-label="Illustrative payment follow-up queue">
              <div className="sm-table-list">
                <div className="sm-table-row">
                  <span className="sm-mono">Invoice #104</span>
                  <span className="sm-status-pill is-amber">Due in 3 days</span>
                </div>
                <div className="sm-table-row">
                  <span className="sm-mono">Invoice #098</span>
                  <span className="sm-status-pill is-blue">Reminder queued</span>
                </div>
              </div>
            </div>
          </article>

          <article className="sm-challenge-card">
            <div>
              <h3 className="sm-h3">Vendor transactions and expenses multiply.</h3>
              <p className="sm-body">
                Purchase orders, supplier invoices, and team expenses arrive in different formats, increasing the risk of
                missed approvals or duplicate entries.
              </p>
            </div>
            <div className="sm-mini-viz" aria-label="Illustrative vendor expense channels">
              <div className="sm-viz-row">
                <span>Email PDFs</span>
                <span>WhatsApp Bills</span>
                <span>PO Approvals</span>
              </div>
              <div className="sm-viz-bars" aria-hidden="true">
                <div className="sm-viz-bar" style={{ height: "45%" }} />
                <div className="sm-viz-bar is-accent" style={{ height: "72%" }} />
                <div className="sm-viz-bar" style={{ height: "64%" }} />
                <div className="sm-viz-bar is-accent" style={{ height: "92%" }} />
              </div>
            </div>
          </article>

          <article className="sm-challenge-card">
            <div>
              <h3 className="sm-h3">Financial and GST reconciliation demand more attention.</h3>
              <p className="sm-body">
                Checking books against GSTR-2B, matching bank statement entries, and resolving exceptions can consume
                days every month.
              </p>
            </div>
            <div className="sm-mini-viz" aria-label="Illustrative reconciliation exception">
              <div className="sm-table-list">
                <div className="sm-table-row">
                  <span className="sm-mono">Books vs. GSTR-2B</span>
                  <span className="sm-status-pill is-amber">Exception flagged</span>
                </div>
                <div className="sm-table-row">
                  <span className="sm-mono">Statement Intake</span>
                  <span className="sm-status-pill is-violet">AI-assisted match</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
