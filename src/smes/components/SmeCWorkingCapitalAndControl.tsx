import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { SmeReceivablesAgeingChart } from "../../components/sme-visuals/SmeDiagrams";
import {
  SmeCreditExposureCard,
  SmeFinancialClosePanel,
  SmeGstAndBankReconPanels,
  SmePayablesCard,
} from "../../components/sme-visuals/SmeDashboards";
import {
  SME_INVENTORY_ITEMS,
  SME_INVOICES,
  SME_OVERVIEW_METRICS,
} from "../../data/illustrative-sme-data/smeDataset";

const TRANSACTION_STAGES = [
  { id: "credit", label: "Customer & Credit", doc: "Limit ₹15,00,000", note: "Exposure ₹11,20,000 reviewed before order confirmation." },
  { id: "order", label: "Order", doc: "SO-8841 · ₹6,80,000", note: "Commercial terms and credit days linked to AR." },
  { id: "fulfilment", label: "Fulfilment", doc: "Chakan Plant A", note: "Inventory dispatched and delivery note recorded." },
  { id: "invoice", label: "Invoice", doc: "INV-20418", note: "GST invoice issued alongside Tally ledger sync." },
  { id: "receivable", label: "Receivable", doc: "18 days past due", note: "Prioritised in open receivables ageing queue." },
  { id: "collections", label: "Collections", doc: "WhatsApp + PayG", note: "Customer payment follow-up linked to invoice thread." },
  { id: "receipt", label: "Recorded Payment", doc: "BNK-701 · ₹4,00,000", note: "Partial receipt allocated against INV-20418 (₹2,80,000 balance)." },
  { id: "recon", label: "Reconciliation", doc: "Controller Review", note: "Email PDF bank statement entry matched and awaiting sign-off." },
];

export function SmeCWorkingCapitalAndControl() {
  const [stageId, setStageId] = useState(TRANSACTION_STAGES[0].id);
  const currentStage =
    TRANSACTION_STAGES.find((s) => s.id === stageId) || TRANSACTION_STAGES[0];

  return (
    <>
      {/* SECTION 03: THE WORKING CAPITAL STRUCTURE */}
      <section id="smec-working-capital" className="smec-section">
        <div className="smec-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Working Capital" title="Working Capital Structure" />
            <h2 className="smec-display smec-h2">Understand where your working capital is moving.</h2>
          </div>

          <div className="smec-open-grid">
            <div>
              <span className="sme-kicker">01 · Receivables</span>
              <h3 className="smec-display smec-h3">Track outstanding invoices & collections.</h3>
              <SmeReceivablesAgeingChart />
            </div>

            <div>
              <span className="sme-kicker">02 · Credit Management</span>
              <h3 className="smec-display smec-h3">Review customer exposure.</h3>
              <SmeCreditExposureCard />
            </div>

            <div>
              <span className="sme-kicker">03 · Inventory</span>
              <h3 className="smec-display smec-h3">Stock value & review priorities.</h3>
              <div className="sme-card">
                <div className="sme-rows">
                  {SME_INVENTORY_ITEMS.map((item) => (
                    <div key={item.sku} className="sme-row">
                      <div>
                        <div className="sme-row-title">{item.name}</div>
                        <div className="sme-row-sub">
                          {item.warehouse} · {item.value} ({item.daysOnHand})
                        </div>
                      </div>
                      <span className={`sme-pill-badge ${item.status === "Healthy" ? "" : "sme-pill-badge--amber"}`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="sme-kicker">04 · Payables & Cash</span>
              <h3 className="smec-display smec-h3">
                Commitments vs. {SME_OVERVIEW_METRICS.cashPosition} recorded cash.
              </h3>
              <SmePayablesCard />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: THE CONNECTED TRANSACTION */}
      <section className="smec-section smec-section--porcelain">
        <div className="smec-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Transaction Lifecycle" title="The Connected Transaction" />
            <h2 className="smec-display smec-h2">
              One transaction. A clearly connected financial journey.
            </h2>
            <p className="smec-lead" style={{ marginBottom: "1rem" }}>
              Illustrative lifecycle for {SME_INVOICES[0].orderId} → {SME_INVOICES[0].id},
              distinguishing receipt allocation from bank reconciliation.
            </p>
          </div>

          <div className="smec-tab-bar" role="tablist" aria-label="Connected Transaction Stages">
            {TRANSACTION_STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={st.id === stageId}
                className={`smec-tab ${st.id === stageId ? "smec-tab--active" : ""}`}
                onClick={() => setStageId(st.id)}
              >
                0{idx + 1}. {st.label}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #DCE3EC",
              borderRadius: "6px",
              padding: "1.75rem",
            }}
          >
            <div style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "0.78rem", color: "#185FA5" }}>
              {currentStage.doc}
            </div>
            <h3 className="smec-display smec-h3">{currentStage.label}</h3>
            <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.6, color: "#374151" }}>
              {currentStage.note}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 05: THE FINANCIAL CONTROL INDEX */}
      <section className="smec-section">
        <div className="smec-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "1.5rem" }}>
            <FlowoneEyebrow badge="Control Index" title="Financial Control Index" />
            <h2 className="smec-display smec-h2">Bring structure to financial exceptions.</h2>
          </div>

          <div className="smec-index-row">
            <div>
              <span className="sme-kicker">01 & 02 · GST & Bank Reconciliation</span>
              <h3 className="smec-display smec-h3">
                Books vs. GSTR-2B & Email/WhatsApp Statement Matching
              </h3>
              <p className="smec-lead">
                Separate statutory GST exception review from AI-assisted bank statement matching,
                with human sign-off before ledger posting.
              </p>
              <a href="/solutions/gst-compliance/" className="smec-btn-secondary">
                Explore GST & Reconciliation →
              </a>
            </div>
            <SmeGstAndBankReconPanels />
          </div>

          <div className="smec-index-row">
            <SmeFinancialClosePanel />
            <div>
              <span className="sme-kicker">03 & 04 · Procurement, Expenses & Close</span>
              <h3 className="smec-display smec-h3">
                Approval workflows & month-end close clarity
              </h3>
              <p className="smec-lead">
                Organize supplier bills, spending approvals, and unresolved close items in one
                auditable review index.
              </p>
              <a href="/solutions/financial-close/" className="smec-btn-secondary">
                Explore Financial Close →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
