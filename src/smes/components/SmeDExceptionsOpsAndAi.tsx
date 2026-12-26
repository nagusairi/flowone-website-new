import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  SmeCopilotSimulation,
  SmeCreditExposureCard,
  SmeGstAndBankReconPanels,
} from "../../components/sme-visuals/SmeDashboards";
import {
  FinanceOpsArchitectureDiagram,
  SmeReceivablesAgeingChart,
} from "../../components/sme-visuals/SmeDiagrams";

export function SmeDExceptionsOpsAndAi() {
  return (
    <>
      {/* CHAPTER 03: FROM OUTSTANDING INVOICES TO CASH */}
      <section id="ch-revenue" className="smed-section">
        <div className="smed-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Chapter 03 · Receivables" title="Invoices to Cash" />
            <h2 className="smed-display smed-h2">
              Make customer receivables easier to understand and act on.
            </h2>
            <p className="smed-lead" style={{ marginBottom: 0 }}>
              Connect Customer-to-Cash, Accounts Receivable, Credit Management, Collections, and
              flowOne Connect without promising guaranteed payment recovery outcomes.
            </p>
          </div>

          <div className="smed-split" id="ch-collections">
            <SmeReceivablesAgeingChart />
            <SmeCreditExposureCard />
          </div>
        </div>
      </section>

      {/* CHAPTER 04: FINANCIAL EXCEPTIONS */}
      <section id="ch-reconciliation" className="smed-section smed-section--porcelain">
        <div className="smed-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Chapter 04 · Exceptions" title="GST & Bank Reconciliation" />
            <h2 className="smed-display smed-h2">See what needs attention.</h2>
            <p className="smed-lead" style={{ marginBottom: 0 }}>
              Review Books vs. GSTR-2B variances alongside Email and WhatsApp bank statement
              matching, with explicit human review states.
            </p>
          </div>
          <SmeGstAndBankReconPanels />
        </div>
      </section>

      {/* SECTION 06: CONNECT FINANCE AND OPERATIONS */}
      <section className="smed-section">
        <div className="smed-wrap">
          <div className="smed-split">
            <div>
              <FlowoneEyebrow badge="Operations + Finance" title="Shared Relationships" />
              <h2 className="smed-display smed-h2">
                Every operational activity has a financial relationship.
              </h2>
              <p className="smed-lead">
                Explore how procurement, suppliers, accounts payable, inventory, warehouse
                activities, customer orders, receivables, and cash connect across your business.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                <a href="/solutions/procure-to-pay/" className="smed-btn-secondary">
                  Procure-to-Pay →
                </a>
                <a href="/solutions/inventory-intelligence/" className="smed-btn-secondary">
                  Inventory Intelligence →
                </a>
              </div>
            </div>
            <FinanceOpsArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* CHAPTER 05: INTELLIGENCE INSIDE THE FLOW */}
      <section id="ch-intelligence" className="smed-section smed-section--ice">
        <div className="smed-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Chapter 05 · Intelligence" title="flowOne Finance Copilot" />
            <h2 className="smed-display smed-h2">Make financial decisions with better context.</h2>
            <p className="smed-lead" style={{ marginBottom: 0 }}>
              Simulated Finance Copilot responses highlight priorities and suggest human review
              actions without executing financial transactions autonomously.
            </p>
          </div>
          <SmeCopilotSimulation />
        </div>
      </section>

      {/* SECTION 08: THE COMMUNICATION JOURNEY */}
      <section className="smed-section">
        <div className="smed-wrap">
          <div className="smed-split">
            <div>
              <FlowoneEyebrow badge="flowOne Connect" title="The Communication Journey" />
              <h2 className="smed-display smed-h2">
                Connect the conversation to the financial work.
              </h2>
              <p className="smed-lead">
                Keep invoice references, Email threads, WhatsApp Business messages, supporting
                documents, and review tasks together. Confirmed WhatsApp Coexistence lets you use
                the same number with both the Business App and API, subject to setup requirements.
              </p>
            </div>
            <div className="sme-card">
              <div className="sme-rows">
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">INV-20418 · WhatsApp Business</div>
                    <div className="sme-row-sub">Customer confirmed ₹4,00,000 NEFT transfer</div>
                  </div>
                  <span className="sme-pill-badge">Linked to AR</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">BILL-4412 · Email Thread</div>
                    <div className="sme-row-sub">Vendor GSTR-2B exception follow-up sent</div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--amber">Review Task</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
