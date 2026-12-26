import { useState } from "react";
import { EnterpriseIntegrationExhibit } from "../../components/enterprise-visuals/EnterpriseExhibits";
import { EXECUTIVE_BRIEF_TOPICS } from "../../data/illustrative-enterprise-data/enterpriseDataset";

const OPS_ACTIVITIES = [
  { name: "Procurement", ref: "PO-4410 · Vendor Commitments" },
  { name: "Vendor Management", ref: "GSTR-2B & Onboarding" },
  { name: "Inventory", ref: "₹24.10 Cr Across 4 Plants" },
  { name: "Warehouse", ref: "GRN & Dispatch Tracking" },
  { name: "Sales-Related Finance", ref: "Credit & Invoicing" },
  { name: "Asset & Expense", ref: "Module-Level Tracking" },
];

export function EntBLayersAndLedger() {
  const [perspectiveId, setPerspectiveId] = useState(EXECUTIVE_BRIEF_TOPICS[0].id);
  const current =
    EXECUTIVE_BRIEF_TOPICS.find((t) => t.id === perspectiveId) || EXECUTIVE_BRIEF_TOPICS[0];

  return (
    <>
      {/* BUSINESS SYSTEMS LAYER */}
      <section className="entb-section">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Layer 01 · Business Systems</span>
            <h2 className="entb-display entb-h2">Build on the systems you already trust.</h2>
          </div>
          <EnterpriseIntegrationExhibit />
        </div>
      </section>

      {/* BUSINESS OPERATIONS LAYER */}
      <section className="entb-section entb-section--porcelain">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Layer 02 · Business Operations</span>
            <h2 className="entb-display entb-h2">Connect the activities that move your enterprise.</h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "0.85rem",
              borderTop: "2px solid #101828",
              paddingTop: "1.5rem",
            }}
          >
            {OPS_ACTIVITIES.map((act) => (
              <div
                key={act.name}
                style={{
                  padding: "1.1rem",
                  border: "1px solid #DCE3EC",
                  background: "#FFFFFF",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "1rem", color: "#101828" }}>{act.name}</div>
                <div
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: "0.74rem",
                    color: "#185FA5",
                    marginTop: "0.35rem",
                  }}
                >
                  {act.ref}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCIAL OPERATIONS LAYER */}
      <section className="entb-section">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px" }}>
            <span className="ent-mono-label">Layer 03 · Financial Operations</span>
            <h2 className="entb-display entb-h2">Give financial activity a connected context.</h2>
          </div>

          <div className="entb-tab-bar" role="tablist" aria-label="Financial Operations Perspectives">
            {EXECUTIVE_BRIEF_TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={t.id === perspectiveId}
                className={`entb-tab ${t.id === perspectiveId ? "entb-tab--active" : ""}`}
                onClick={() => setPerspectiveId(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="ent-exhibit--porcelain">
            <div className="ent-exhibit-head">
              <div>
                <span className="ent-mono-label">Synthetic Demonstration Ledger</span>
                <h3 className="ent-exhibit-title">{current.label}</h3>
              </div>
              <span className="ent-tag">Illustrative View</span>
            </div>
            <p style={{ margin: "0 0 1.25rem", lineHeight: 1.6 }}>{current.summary}</p>
            <div className="ent-table-wrap">
              <table className="ent-table">
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Entity</th>
                    <th>Context</th>
                    <th>State</th>
                  </tr>
                </thead>
                <tbody>
                  {current.exceptions.map((ex) => (
                    <tr key={ex.ref}>
                      <td style={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 600 }}>{ex.ref}</td>
                      <td>{ex.entity}</td>
                      <td>{ex.detail}</td>
                      <td><span className="ent-tag ent-tag--amber">{ex.state}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
