import { useState } from "react";
import { SmeReceivablesAgeingChart } from "../../components/sme-visuals/SmeDiagrams";
import {
  SmeCreditExposureCard,
  SmeGstAndBankReconPanels,
} from "../../components/sme-visuals/SmeDashboards";
import { SME_META, SME_OVERVIEW_METRICS } from "../../data/illustrative-sme-data/smeDataset";

const WC_COMPONENTS = [
  {
    id: "receivables",
    label: "Receivables",
    value: SME_OVERVIEW_METRICS.receivablesTotal,
    explanation:
      "Outstanding customer invoices awaiting collection. Faster coordination shortens the time from billing to cash.",
  },
  {
    id: "inventory",
    label: "Inventory",
    value: SME_OVERVIEW_METRICS.inventoryValue,
    explanation:
      "Capital held in raw materials and finished goods across plants and depots before sales dispatch.",
  },
  {
    id: "payables",
    label: "Payables",
    value: SME_OVERVIEW_METRICS.upcomingPayables,
    explanation:
      "Upcoming supplier obligations tracked alongside GSTR-2B verification before payout release.",
  },
  {
    id: "cash",
    label: "Cash",
    value: SME_OVERVIEW_METRICS.cashPosition,
    explanation:
      "Recorded cash position updated as Email and WhatsApp bank statements are matched and approved.",
  },
];

export function SmeFWorkingCapitalAndRecon() {
  const [wcId, setWcId] = useState(WC_COMPONENTS[0].id);
  const currentWc = WC_COMPONENTS.find((w) => w.id === wcId) || WC_COMPONENTS[0];

  return (
    <>
      {/* WORKING CAPITAL INTELLIGENCE */}
      <section className="smef-section smef-section--ice">
        <div className="smef-wrap">
          <div style={{ maxWidth: "740px" }}>
            <h2 className="smef-display smef-h2">Make every rupee work harder.</h2>
            <p className="smef-lead" style={{ marginBottom: "1rem" }}>
              Select a working capital component below to inspect its role in the financial cycle.
              ({SME_META.disclaimer})
            </p>
          </div>

          <div className="smef-pill-bar" role="tablist" aria-label="Working Capital Components">
            {WC_COMPONENTS.map((w) => (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={w.id === wcId}
                className={`smef-pill ${w.id === wcId ? "smef-pill--active" : ""}`}
                onClick={() => setWcId(w.id)}
              >
                {w.label}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #DCE3EC",
              borderRadius: "14px",
              padding: "2rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div style={{ maxWidth: "660px" }}>
              <span className="sme-kicker">Demonstration Data · {currentWc.label}</span>
              <h3 className="smef-display smef-h3">{currentWc.value}</h3>
              <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.6, color: "#374151" }}>
                {currentWc.explanation}
              </p>
            </div>
            <span className="sme-pill-badge">Illustrative Cycle</span>
          </div>
        </div>
      </section>

      {/* CUSTOMER-TO-CASH */}
      <section className="smef-section">
        <div className="smef-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <h2 className="smef-display smef-h2">From invoice to collection. Stay in control.</h2>
            <p className="smef-lead" style={{ marginBottom: 0 }}>
              Sales invoice → Outstanding receivable → Credit review → Collection follow-up → Payment
              received → Reconciliation.
            </p>
          </div>

          <div className="smef-split">
            <SmeReceivablesAgeingChart />
            <SmeCreditExposureCard />
          </div>

          <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <a href="/solutions/customer-to-cash/" className="smef-btn-secondary">
              Customer-to-Cash →
            </a>
            <a href="/solutions/credit-management/" className="smef-btn-secondary">
              Credit Management →
            </a>
          </div>
        </div>
      </section>

      {/* CASH, BANKING AND GST */}
      <section className="smef-section smef-section--porcelain">
        <div className="smef-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <h2 className="smef-display smef-h2">Less chasing. More clarity.</h2>
            <p className="smef-lead" style={{ marginBottom: 0 }}>
              Email and WhatsApp bank statement ingestion paired with Books vs. GSTR-2B exception
              review—keeping statutory filing and ledger posting under human control.
            </p>
          </div>
          <SmeGstAndBankReconPanels />
        </div>
      </section>
    </>
  );
}
