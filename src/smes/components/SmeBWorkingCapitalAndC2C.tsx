import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { SmeReceivablesAgeingChart } from "../../components/sme-visuals/SmeDiagrams";
import {
  SmeCreditExposureCard,
  SmePayablesCard,
} from "../../components/sme-visuals/SmeDashboards";
import {
  SME_INVENTORY_ITEMS,
  SME_INVOICES,
  SME_OVERVIEW_METRICS,
} from "../../data/illustrative-sme-data/smeDataset";

const ORDER_TO_CASH_STEPS = [
  {
    id: "context",
    label: "1. Customer & Credit",
    detail: "Mahalaxmi Auto Ancillaries · Exposure ₹11,20,000 / Limit ₹15,00,000 checked before dispatch.",
  },
  {
    id: "order",
    label: "2. Sales Order",
    detail: "SO-8841 (₹6,80,000) logged with payment terms and delivery schedule.",
  },
  {
    id: "fulfilment",
    label: "3. Inventory & Fulfilment",
    detail: "Chakan Plant A stock allocation confirmed without delaying production.",
  },
  {
    id: "invoice",
    label: "4. Invoice",
    detail: "INV-20418 issued alongside Tally ledger sync and dispatched via Email & WhatsApp Business.",
  },
  {
    id: "receivable",
    label: "5. Receivable",
    detail: "Tracked in open receivables (₹48,60,000 total) and flagged at 18 days past due.",
  },
  {
    id: "collection",
    label: "6. Collections & Receipt",
    detail: "Partial receipt BNK-701 (₹4,00,000) captured from Email PDF bank statement.",
  },
  {
    id: "visibility",
    label: "7. Reconciliation & Cash",
    detail: "AI-assisted match routed for controller sign-off, updating cash visibility (₹26,80,000).",
  },
];

export function SmeBWorkingCapitalAndC2C() {
  const [stepId, setStepId] = useState(ORDER_TO_CASH_STEPS[0].id);
  const activeStep =
    ORDER_TO_CASH_STEPS.find((s) => s.id === stepId) || ORDER_TO_CASH_STEPS[0];

  return (
    <>
      {/* SECTION 03: WORKING CAPITAL IN MOTION */}
      <section id="smeb-working-capital" className="smeb-section">
        <div className="smeb-wrap" style={{ display: "flex", flexDirection: "column", gap: "4.5rem" }}>
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Working Capital" title="Working Capital in Motion" />
            <h2 className="smeb-display smeb-h2">Money moves through every part of your business.</h2>
          </div>

          {/* Scene A */}
          <div className="smeb-split">
            <div>
              <span className="sme-kicker">Scene A · Money Customers Owe You</span>
              <h3 className="smeb-display smeb-h3">Get paid faster.</h3>
              <p className="smeb-lead">
                Track outstanding invoices, review credit exposure, coordinate collections and
                maintain customer payment context across Customer-to-Cash, Receivables, Credit
                Management, and Collections.
              </p>
              <a href="/solutions/customer-to-cash/" className="smeb-btn-secondary">
                Explore Customer-to-Cash →
              </a>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <SmeReceivablesAgeingChart />
              <SmeCreditExposureCard />
            </div>
          </div>

          {/* Scene B */}
          <div className="smeb-split smeb-split--reverse">
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <SmePayablesCard />
              <div className="sme-card">
                <div className="sme-card-head">
                  <div>
                    <span className="sme-kicker">Inventory & Warehouse · Illustrative</span>
                    <h4 className="sme-card-title">₹34,50,000 Stock Capital</h4>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--amber">1 Slow-Moving SKU</span>
                </div>
                <div className="sme-rows">
                  {SME_INVENTORY_ITEMS.map((item) => (
                    <div key={item.sku} className="sme-row">
                      <div>
                        <div className="sme-row-title">{item.name}</div>
                        <div className="sme-row-sub">
                          {item.warehouse} · {item.daysOnHand} · {item.value}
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
              <span className="sme-kicker">Scene B · Money Tied Up in Operations</span>
              <h3 className="smeb-display smeb-h3">Make working capital more visible.</h3>
              <p className="smeb-lead">
                Bring inventory information, procurement requirements and supplier commitments into a
                more connected financial view across Inventory Intelligence, Warehouse,
                Procure-to-Pay, and Accounts Payable.
              </p>
              <a href="/solutions/procure-to-pay/" className="smeb-btn-secondary">
                Explore Procure-to-Pay →
              </a>
            </div>
          </div>

          {/* Scene C */}
          <div className="smeb-split">
            <div>
              <span className="sme-kicker">Scene C · Money Coming In and Going Out</span>
              <h3 className="smeb-display smeb-h3">Know what your cash position means.</h3>
              <p className="smeb-lead">
                Review relevant recorded cash information, expected receipts, upcoming payments and
                reconciliation exceptions across Cash and Banking, AI Bank Reconciliation, and
                Forecasting.
              </p>
              <a href="/solutions/cash-and-banking/" className="smeb-btn-secondary">
                Explore Cash & Banking →
              </a>
            </div>

            <div className="sme-card" style={{ background: "#F6F9FD" }}>
              <div className="sme-card-head">
                <div>
                  <span className="sme-kicker">Cash Movement Timeline · Illustrative</span>
                  <h4 className="sme-card-title">Recorded Cash & Near-Term Commitments</h4>
                </div>
                <span className="sme-pill-badge">Illustrative View</span>
              </div>
              <div className="sme-kpi-grid">
                <div className="sme-kpi">
                  <div className="sme-kpi-label">Recorded Cash</div>
                  <div className="sme-kpi-val" style={{ color: "#185FA5" }}>
                    {SME_OVERVIEW_METRICS.cashPosition}
                  </div>
                </div>
                <div className="sme-kpi">
                  <div className="sme-kpi-label">Open Receivables</div>
                  <div className="sme-kpi-val">{SME_OVERVIEW_METRICS.receivablesTotal}</div>
                </div>
                <div className="sme-kpi">
                  <div className="sme-kpi-label">Upcoming Payables</div>
                  <div className="sme-kpi-val" style={{ color: "#534AB7" }}>
                    {SME_OVERVIEW_METRICS.upcomingPayables}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: FROM ORDER TO CASH */}
      <section className="smeb-section smeb-section--ice">
        <div className="smeb-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Order to Cash" title="Connected Financial Journey" />
            <h2 className="smeb-display smeb-h2">One transaction. A connected financial journey.</h2>
            <p className="smeb-lead" style={{ marginBottom: "1rem" }}>
              Follow illustrative order {SME_INVOICES[0].orderId} → {SME_INVOICES[0].id} across the
              financial current.
            </p>
          </div>

          <div className="smeb-pill-bar" role="tablist" aria-label="Order to Cash Stages">
            {ORDER_TO_CASH_STEPS.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={st.id === stepId}
                className={`smeb-pill ${st.id === stepId ? "smeb-pill--active" : ""}`}
                onClick={() => setStepId(st.id)}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #DCE3EC",
              borderRadius: "16px",
              padding: "clamp(1.5rem, 3vw, 2.25rem)",
            }}
          >
            <span className="sme-kicker">Selected Stage · Illustrative</span>
            <h3 className="smeb-display smeb-h3" style={{ marginTop: "0.35rem" }}>
              {activeStep.label}
            </h3>
            <p style={{ margin: 0, fontSize: "1.05rem", lineHeight: 1.6, color: "#374151" }}>
              {activeStep.detail}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
