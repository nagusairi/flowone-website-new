import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { SmeReceivablesAgeingChart } from "../../components/sme-visuals/SmeDiagrams";
import {
  SmeCreditExposureCard,
  SmeExceptionCentre,
  SmePayablesCard,
} from "../../components/sme-visuals/SmeDashboards";
import { SME_INVENTORY_ITEMS, SME_INVOICES } from "../../data/illustrative-sme-data/smeDataset";

const TX_STAGES = [
  { id: "credit", label: "Customer & Credit", doc: "Limit ₹15,00,000", status: "Within Limit", action: "Confirm dispatch terms" },
  { id: "order", label: "Order", doc: "SO-8841 · ₹6,80,000", status: "Confirmed", action: "Allocate stock" },
  { id: "inventory", label: "Inventory", doc: "Chakan Plant A", status: "Dispatched", action: "Generate GST invoice" },
  { id: "invoice", label: "Invoice", doc: "INV-20418", status: "Issued", action: "Send via Email & WhatsApp" },
  { id: "receivables", label: "Receivables", doc: "18 days past due", status: "Overdue", action: "Prioritise collection" },
  { id: "collections", label: "Collections", doc: "WhatsApp + PayG", status: "Follow-up Open", action: "Track customer NEFT" },
  { id: "receipt", label: "Recorded Receipt", doc: "BNK-701 · ₹4,00,000", status: "Partial Receipt", action: "Allocate to INV-20418" },
  { id: "recon", label: "Reconciliation", doc: "Email PDF Statement", status: "Human Review", action: "Controller sign-off" },
];

const OPS_VIEWS = [
  {
    id: "procurement",
    label: "Procurement",
    summary: "Track purchase orders (PO-1904, PO-1898) and supplier commitments before bills arrive.",
    href: "/solutions/procure-to-pay/",
  },
  {
    id: "ap",
    label: "Accounts Payable",
    summary: "Review ₹19,25,000 in upcoming supplier bills alongside GSTR-2B hold status.",
    href: "/solutions/accounts-payable/",
  },
  {
    id: "inventory",
    label: "Inventory",
    summary: "Monitor ₹34,50,000 stock value, slow-moving SKUs (68 days on hand), and reorder alerts.",
    href: "/solutions/inventory-intelligence/",
  },
  {
    id: "warehouse",
    label: "Warehouse",
    summary: "Maintain multi-plant & depot stock visibility across Chakan Plant A and Ahmedabad Depot.",
    href: "/solutions/warehouse/",
  },
  {
    id: "expenses",
    label: "Expense Management",
    summary: "Organise operational spending, employee claims, and approval queues.",
    href: "/solutions/expense-management/",
  },
  {
    id: "assets",
    label: "Asset Management",
    summary: "Track business asset records alongside operational finance workflows.",
    href: "/solutions/asset-management/",
  },
];

export function SmeEReceivablesExceptionsOps() {
  const [txStage, setTxStage] = useState(TX_STAGES[0].id);
  const [opsView, setOpsView] = useState(OPS_VIEWS[0].id);

  const currentTx = TX_STAGES.find((t) => t.id === txStage) || TX_STAGES[0];
  const currentOps = OPS_VIEWS.find((o) => o.id === opsView) || OPS_VIEWS[0];

  return (
    <>
      {/* SECTION 04: RECEIVABLES AND CREDIT INTELLIGENCE */}
      <section className="smee-section smee-section--ice">
        <div className="smee-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Receivables & Credit" title="Customer Exposure" />
            <h2 className="smee-display smee-h2">Know what you are owed. Know what needs attention.</h2>
          </div>

          <div className="smee-two-col">
            <SmeReceivablesAgeingChart />
            <SmeCreditExposureCard />
          </div>

          <div style={{ marginTop: "1.25rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <a href="/solutions/customer-to-cash/" className="smee-btn-secondary">
              Customer-to-Cash →
            </a>
            <a href="/solutions/credit-management/" className="smee-btn-secondary">
              Credit Management →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 05: THE FINANCIAL EXCEPTION CENTRE */}
      <section className="smee-section">
        <div className="smee-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Exception Centre" title="Financial Exception Centre" />
            <h2 className="smee-display smee-h2">
              Focus on the financial exceptions that require attention.
            </h2>
          </div>
          <SmeExceptionCentre />
        </div>
      </section>

      {/* SECTION 06: CONNECTED TRANSACTION EXPLORER */}
      <section className="smee-section smee-section--porcelain">
        <div className="smee-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Direct Explorer" title="Connected Transaction Explorer" />
            <h2 className="smee-display smee-h2">Follow a transaction across your business.</h2>
            <p className="smee-lead" style={{ marginBottom: "1rem" }}>
              Select any stage of {SME_INVOICES[0].orderId} → {SME_INVOICES[0].id} directly.
            </p>
          </div>

          <div className="smee-pill-bar" role="tablist" aria-label="Transaction Explorer Stages">
            {TX_STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={st.id === txStage}
                className={`smee-pill ${st.id === txStage ? "smee-pill--active" : ""}`}
                onClick={() => setTxStage(st.id)}
              >
                0{idx + 1}. {st.label}
              </button>
            ))}
          </div>

          <div className="sme-card">
            <div className="sme-card-head">
              <div>
                <span className="sme-kicker">{currentTx.doc}</span>
                <h3 className="sme-card-title" style={{ fontSize: "20px" }}>{currentTx.label}</h3>
              </div>
              <span className="sme-pill-badge">{currentTx.status}</span>
            </div>
            <p style={{ margin: 0, fontSize: "15px", color: "#374151" }}>
              Contextual next action: <strong>{currentTx.action}</strong>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 07: PROCUREMENT, INVENTORY AND PAYABLES */}
      <section className="smee-section">
        <div className="smee-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Operations Overview" title="Procurement, Inventory & Payables" />
            <h2 className="smee-display smee-h2">
              See the financial relationship behind operational decisions.
            </h2>
          </div>

          <div className="smee-pill-bar" role="tablist" aria-label="Operations Modules">
            {OPS_VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={v.id === opsView}
                className={`smee-pill ${v.id === opsView ? "smee-pill--active" : ""}`}
                onClick={() => setOpsView(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>

          <div className="smee-split">
            <div className="sme-card" style={{ background: "#F6F9FD" }}>
              <span className="sme-kicker">Selected Operational Module</span>
              <h3 className="smee-display smee-h3">{currentOps.label}</h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.6, color: "#374151" }}>
                {currentOps.summary}
              </p>
              <a href={currentOps.href} className="smee-btn-secondary">
                Explore {currentOps.label} →
              </a>
            </div>

            {opsView === "inventory" || opsView === "warehouse" ? (
              <div className="sme-card">
                <div className="sme-rows">
                  {SME_INVENTORY_ITEMS.map((item) => (
                    <div key={item.sku} className="sme-row">
                      <div>
                        <div className="sme-row-title">{item.name}</div>
                        <div className="sme-row-sub">{item.warehouse} · {item.daysOnHand} · {item.value}</div>
                      </div>
                      <span className={`sme-pill-badge ${item.status === "Healthy" ? "" : "sme-pill-badge--amber"}`}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <SmePayablesCard />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
