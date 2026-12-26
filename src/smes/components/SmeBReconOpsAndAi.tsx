import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  SmeCopilotSimulation,
  SmeGstAndBankReconPanels,
} from "../../components/sme-visuals/SmeDashboards";
import { FinanceOpsArchitectureDiagram } from "../../components/sme-visuals/SmeDiagrams";

export function SmeBReconOpsAndAi() {
  return (
    <>
      {/* SECTION 05: EXCEPTIONS INTO CLARITY */}
      <section className="smeb-section">
        <div className="smeb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Exceptions into Clarity" title="GST & Bank Reconciliation" />
            <h2 className="smeb-display smeb-h2">
              See what needs attention before it becomes harder to resolve.
            </h2>
            <p className="smeb-lead" style={{ marginBottom: 0 }}>
              Bring GST reconciliation (Books vs. GSTR-2B) and AI-assisted bank statement matching
              (via Email or WhatsApp Business) into a structured review environment.
            </p>
          </div>
          <SmeGstAndBankReconPanels />
        </div>
      </section>

      {/* SECTION 06: FINANCE AND OPERATIONS, TOGETHER */}
      <section className="smeb-section smeb-section--porcelain">
        <div className="smeb-wrap">
          <div className="smeb-split">
            <div>
              <FlowoneEyebrow badge="Converging Currents" title="Finance & Operations" />
              <h2 className="smeb-display smeb-h2">
                Every operational decision has a financial consequence.
              </h2>
              <p className="smeb-lead">
                Operational and financial currents converge so suppliers, procurement, inventory,
                warehouse operations, customer orders, receivables, payables, and cash share
                business context while retaining distinct team responsibilities.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                <a href="/solutions/procure-to-pay/" className="smeb-btn-secondary">
                  Procure-to-Pay →
                </a>
                <a href="/solutions/inventory-intelligence/" className="smeb-btn-secondary">
                  Inventory Intelligence →
                </a>
              </div>
            </div>
            <FinanceOpsArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* SECTION 07: INTELLIGENCE INSIDE THE FLOW */}
      <section className="smeb-section smeb-section--lavender">
        <div className="smeb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Intelligence Moment" title="flowOne Finance Copilot" />
            <h2 className="smeb-display smeb-h2">
              Give your finance team intelligence, not more manual work.
            </h2>
            <p className="smeb-lead" style={{ marginBottom: 0 }}>
              Explore simulated scenarios below. AI-assisted interpretations highlight priorities
              and suggest review actions while human controllers retain final approval.
            </p>
          </div>
          <SmeCopilotSimulation />
        </div>
      </section>

      {/* SECTION 08: BUSINESS CONVERSATIONS IN CONTEXT */}
      <section className="smeb-section">
        <div className="smeb-wrap">
          <div className="smeb-split">
            <div>
              <FlowoneEyebrow badge="flowOne Connect" title="Conversations in Context" />
              <h2 className="smeb-display smeb-h2">
                Keep the conversation connected to the transaction.
              </h2>
              <p className="smeb-lead">
                Connect customer payment reminders, supplier invoice clarifications, Email, WhatsApp
                Business, and shared documents directly to the underlying financial record.
              </p>
              <div
                style={{
                  background: "#EAF3FC",
                  border: "1px solid #CFE2F7",
                  borderRadius: "12px",
                  padding: "1.1rem 1.25rem",
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  color: "#1F2937",
                }}
              >
                <strong style={{ color: "#185FA5" }}>WhatsApp Coexistence Support:</strong> Use the
                same WhatsApp Business number with both the WhatsApp Business App and Business
                Platform/API, subject to applicable onboarding and setup requirements.
              </div>
            </div>

            <div className="sme-card">
              <div className="sme-card-head">
                <div>
                  <span className="sme-kicker">flowOne Connect · Illustrative</span>
                  <h4 className="sme-card-title">Invoices, Email, WhatsApp & Review Tasks</h4>
                </div>
                <span className="sme-pill-badge">Contextual Collaboration</span>
              </div>
              <div className="sme-rows">
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">INV-20418 · Mahalaxmi Auto Ancillaries</div>
                    <div className="sme-row-sub">
                      WhatsApp Business · Partial NEFT confirmation attached to AR thread
                    </div>
                  </div>
                  <span className="sme-pill-badge">Synced to AR</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">BILL-4412 · Narmada Industrial Fasteners</div>
                    <div className="sme-row-sub">
                      Email · Vendor GST filing query linked to AP hold task
                    </div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--amber">Task Open</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
