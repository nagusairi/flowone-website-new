import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { SmeReceivablesAgeingChart } from "../../components/sme-visuals/SmeDiagrams";
import {
  SmeCreditExposureCard,
  SmePayablesCard,
} from "../../components/sme-visuals/SmeDashboards";
import { SME_INVOICES, SME_INVENTORY_ITEMS, SME_OVERVIEW_METRICS } from "../../data/illustrative-sme-data/smeDataset";

const C2C_STAGES = [
  {
    id: "credit",
    label: "1. Customer & Credit",
    title: "Credit limit and exposure check",
    ref: "Mahalaxmi Auto Ancillaries · Limit ₹15,00,000",
    detail: "Review existing open balance (₹11,20,000) and payment history before confirming dispatch.",
  },
  {
    id: "order",
    label: "2. Order",
    title: "Sales order logged",
    ref: "SO-8841 · ₹6,80,000",
    detail: "Order terms, credit days, and delivery milestones are linked directly to customer finance records.",
  },
  {
    id: "invoice",
    label: "3. Invoice",
    title: "GST invoice dispatched",
    ref: "INV-20418 · ₹6,80,000",
    detail: "Invoice issued alongside Tally ledger sync and shared via Email & WhatsApp Business.",
  },
  {
    id: "receivable",
    label: "4. Receivable",
    title: "Ageing & due-date tracking",
    ref: "INV-20418 · 18 days past due",
    detail: "Appears in the receivables priority queue so your AR team knows which accounts need attention.",
  },
  {
    id: "collections",
    label: "5. Collections",
    title: "Contextual payment follow-up",
    ref: "WhatsApp Business Thread + PayG Link",
    detail: "Finance sends a polite reminder with invoice reference; customer confirms partial NEFT/RTGS.",
  },
  {
    id: "receipt",
    label: "6. Recorded Receipt",
    title: "Partial receipt captured",
    ref: "BNK-701 · ₹4,00,000 received",
    detail: "Statement entry captured from Email PDF statement and linked to INV-20418 (₹2,80,000 balance).",
  },
  {
    id: "reconciliation",
    label: "7. Reconciliation",
    title: "AI-assisted matching & human sign-off",
    ref: "Controller review complete",
    detail: "Matched receipt updates open receivables and cash visibility once approved by your finance team.",
  },
];

export function SmeBentoAndC2C() {
  const [stageId, setStageId] = useState(C2C_STAGES[0].id);
  const activeStage = C2C_STAGES.find((s) => s.id === stageId) || C2C_STAGES[0];

  return (
    <>
      {/* SECTION 03: WORKING CAPITAL INTELLIGENCE (DECONSTRUCTED BENTO) */}
      <section id="sme-working-capital" className="sme-section">
        <div className="sme-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Working Capital" title="Working Capital Intelligence" />
            <h2 className="sme-display sme-h2">
              Money is moving through your business. Make it easier to see where.
            </h2>
          </div>

          <div className="sme-bento">
            {/* Bento A — Dominant 7-col */}
            <div className="sme-bento-cell sme-span-7" style={{ background: "#F6F9FD" }}>
              <div>
                <span className="sme-kicker">Bento A · Receivables & Collections</span>
                <h3 className="sme-display sme-h3">Get paid faster.</h3>
                <p style={{ margin: 0, color: "#374151", lineHeight: 1.6 }}>
                  Track outstanding invoices, coordinate customer follow-ups and identify
                  receivables requiring attention.
                </p>
              </div>
              <SmeReceivablesAgeingChart />
            </div>

            {/* Bento B — 5-col */}
            <div className="sme-bento-cell sme-span-5">
              <div>
                <span className="sme-kicker">Bento B · Credit Management</span>
                <h3 className="sme-display sme-h3">Understand customer exposure.</h3>
                <p style={{ margin: 0, color: "#374151", lineHeight: 1.6 }}>
                  Bring customer credit information, outstanding balances and review requirements
                  into a more connected financial workflow.
                </p>
              </div>
              <SmeCreditExposureCard />
            </div>

            {/* Bento C — 4-col */}
            <div className="sme-bento-cell sme-span-4" style={{ background: "#FAFAFC" }}>
              <div>
                <span className="sme-kicker">Bento C · Cash & Banking</span>
                <h3 className="sme-display sme-h3">See cash with better context.</h3>
                <p style={{ margin: 0, color: "#374151", lineHeight: 1.6 }}>
                  Connect relevant cash information, receipts, payables and reconciliation
                  workflows.
                </p>
              </div>
              <div className="sme-card">
                <div className="sme-kpi-label">Recorded Cash (Illustrative)</div>
                <div className="sme-kpi-val" style={{ color: "#185FA5", fontSize: "24px" }}>
                  {SME_OVERVIEW_METRICS.cashPosition}
                </div>
                <div className="sme-foot-note">
                  <span>Receivables: {SME_OVERVIEW_METRICS.receivablesTotal}</span>
                  <span>Payables: {SME_OVERVIEW_METRICS.upcomingPayables}</span>
                </div>
              </div>
            </div>

            {/* Bento D — 4-col */}
            <div className="sme-bento-cell sme-span-4">
              <div>
                <span className="sme-kicker">Bento D · Inventory Intelligence</span>
                <h3 className="sme-display sme-h3">Understand where capital is tied up.</h3>
                <p style={{ margin: 0, color: "#374151", lineHeight: 1.6 }}>
                  Connect inventory visibility with operational and financial decision-making.
                </p>
              </div>
              <div className="sme-rows">
                {SME_INVENTORY_ITEMS.slice(0, 2).map((item) => (
                  <div key={item.sku} className="sme-row">
                    <div>
                      <div className="sme-row-title">{item.name}</div>
                      <div className="sme-row-sub">
                        {item.value} · {item.daysOnHand}
                      </div>
                    </div>
                    <span
                      className={`sme-pill-badge ${
                        item.status === "Healthy" ? "" : "sme-pill-badge--amber"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bento E — 4-col */}
            <div className="sme-bento-cell sme-span-4" style={{ background: "#F6F9FD" }}>
              <div>
                <span className="sme-kicker">Bento E · Accounts Payable</span>
                <h3 className="sme-display sme-h3">Stay ahead of supplier commitments.</h3>
                <p style={{ margin: 0, color: "#374151", lineHeight: 1.6 }}>
                  Organize supplier invoices, upcoming payables and relevant payment review
                  workflows.
                </p>
              </div>
              <SmePayablesCard />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: CUSTOMER-TO-CASH */}
      <section className="sme-section sme-section--porcelain">
        <div className="sme-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Customer-to-Cash" title="Connected Lifecycle" />
            <h2 className="sme-display sme-h2">From customer order to collected payment.</h2>
            <p className="sme-lead" style={{ marginBottom: "1rem" }}>
              Explore how one illustrative B2B transaction ({SME_INVOICES[0].orderId} →{" "}
              {SME_INVOICES[0].id}) stays connected across credit, collections, and reconciliation.
            </p>
          </div>

          <div className="sme-stage-bar" role="tablist" aria-label="Customer-to-Cash Stages">
            {C2C_STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={st.id === stageId}
                className={`sme-stage-btn ${st.id === stageId ? "sme-stage-btn--active" : ""}`}
                onClick={() => setStageId(st.id)}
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
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <span className="sme-kicker">{activeStage.ref}</span>
              <h3 className="sme-display sme-h3" style={{ marginTop: "0.35rem" }}>
                {activeStage.title}
              </h3>
              <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.6, color: "#374151" }}>
                {activeStage.detail}
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              <a href="/solutions/customer-to-cash/" className="sme-btn-secondary">
                Customer-to-Cash →
              </a>
              <a href="/solutions/credit-management/" className="sme-btn-secondary">
                Credit Management →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
