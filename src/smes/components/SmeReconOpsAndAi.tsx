import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  SmeCopilotSimulation,
  SmeGstAndBankReconPanels,
} from "../../components/sme-visuals/SmeDashboards";
import { FinanceOpsArchitectureDiagram } from "../../components/sme-visuals/SmeDiagrams";

export function SmeReconOpsAndAi() {
  return (
    <>
      {/* SECTION 05: GST AND BANK RECONCILIATION */}
      <section className="sme-section">
        <div className="sme-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Reconciliation" title="GST & Bank Statements" />
            <h2 className="sme-display sme-h2">
              Less time searching. More clarity on what needs attention.
            </h2>
            <p className="sme-lead" style={{ marginBottom: 0 }}>
              Review Books vs. GSTR-2B exceptions separately from Email and WhatsApp bank statement
              matching, while keeping statutory filing and ledger posting under human control.
            </p>
          </div>
          <SmeGstAndBankReconPanels />
        </div>
      </section>

      {/* SECTION 06: CONNECT FINANCE WITH OPERATIONS */}
      <section className="sme-section sme-section--ice">
        <div className="sme-wrap">
          <div className="sme-split">
            <div>
              <FlowoneEyebrow badge="Connected Operations" title="Finance + Operations" />
              <h2 className="sme-display sme-h2">
                Every operational decision has a financial consequence.
              </h2>
              <p className="sme-lead">
                Connect procurement, supplier transactions, accounts payable, warehouse operations,
                customer orders, receivables, and cash visibility so operational teams and finance
                work from shared context.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                <a href="/solutions/procure-to-pay/" className="sme-btn-secondary">
                  Procure-to-Pay →
                </a>
                <a href="/solutions/inventory-intelligence/" className="sme-btn-secondary">
                  Inventory Intelligence →
                </a>
              </div>
            </div>
            <FinanceOpsArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* SECTION 07: AI INSIDE YOUR FINANCE WORKFLOWS */}
      <section className="sme-section">
        <div className="sme-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="AI Intelligence" title="flowOne Finance Copilot" />
            <h2 className="sme-display sme-h2">
              Give your finance team intelligence, not more manual work.
            </h2>
            <p className="sme-lead" style={{ marginBottom: 0 }}>
              Explore simulated SME queries below. Copilot highlights exceptions and suggests a
              review action while your team retains approval authority.
            </p>
          </div>
          <SmeCopilotSimulation />
        </div>
      </section>

      {/* SECTION 08: CONNECT YOUR BUSINESS COMMUNICATION */}
      <section className="sme-section sme-section--porcelain">
        <div className="sme-wrap">
          <div className="sme-split">
            <div>
              <FlowoneEyebrow badge="flowOne Connect" title="Business Communication" />
              <h2 className="sme-display sme-h2">
                Keep financial conversations connected to the work.
              </h2>
              <p className="sme-lead">
                Link customer payment follow-ups, supplier invoice clarifications, Email, and
                WhatsApp Business threads directly to the underlying invoice, PO, or reconciliation
                item.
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
                <strong style={{ color: "#185FA5" }}>WhatsApp Coexistence Support:</strong> Your
                team can use the same WhatsApp Business number with both the WhatsApp Business App
                and Business Platform/API, subject to applicable Meta onboarding and setup
                requirements.
              </div>
            </div>

            <div className="sme-card">
              <div className="sme-card-head">
                <div>
                  <span className="sme-kicker">flowOne Connect · Illustrative Threads</span>
                  <h4 className="sme-card-title">Contextual Finance & Operations Collaboration</h4>
                </div>
                <span className="sme-pill-badge">Email + WhatsApp</span>
              </div>
              <div className="sme-rows">
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">INV-20418 · Mahalaxmi Auto Ancillaries</div>
                    <div className="sme-row-sub">
                      WhatsApp Business · Customer shared NEFT UTR for ₹4,00,000 partial payment
                    </div>
                  </div>
                  <span className="sme-pill-badge">Linked to AR</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">BILL-4412 · Narmada Industrial Fasteners</div>
                    <div className="sme-row-sub">
                      Email · Requested updated GSTR-1 filing confirmation before payout release
                    </div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--amber">GST Hold</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">PO-1904 · Internal Approval Note</div>
                    <div className="sme-row-sub">
                      Procurement & Finance Controller aligned on Chakan Plant delivery batch
                    </div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--violet">Approved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
