import { EnterpriseGovernanceMatrix } from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";
import { IntelligenceStack3D } from "../../components/enterprise-visuals/IntelligenceStack3D";

const TERRAIN_FORCES = [
  { label: "Outstanding Receivables", value: "₹18.40 Cr", role: "Inflow source awaiting collection" },
  { label: "Collection Priorities", value: "₹3.15 Cr", role: "30+ days past due across 4 accounts" },
  { label: "Inventory Commitments", value: "₹24.10 Cr", role: "Capital held across 4 plants & 6 depots" },
  { label: "Supplier Obligations", value: "₹11.20 Cr", role: "14-day vendor settlement schedule" },
  { label: "Expected Cash Inflows", value: "₹9.60 Cr", role: "Statement-reconciled recorded cash" },
];

export function EntCTerrainGovAndStack() {
  return (
    <>
      {/* FINANCIAL TERRAIN */}
      <section className="entc-section entc-section--ice">
        <div className="entc-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Working Capital Terrain · Illustrative</span>
            <h2 className="entc-display entc-h2">
              Understand the forces shaping working capital.
            </h2>
          </div>

          <div className="ent-exhibit">
            <div className="ent-exhibit-head">
              <div>
                <span className="ent-mono-label">Contour Legend · Synthetic Demonstration Data</span>
                <h3 className="ent-exhibit-title">Capital Pressure &amp; Operational Dependencies</h3>
              </div>
              <span className="ent-tag">Illustrative</span>
            </div>
            <div className="ent-table-wrap">
              <table className="ent-table">
                <thead>
                  <tr>
                    <th>Working Capital Force</th>
                    <th>Illustrative Position</th>
                    <th>Operational Dependency</th>
                  </tr>
                </thead>
                <tbody>
                  {TERRAIN_FORCES.map((f) => (
                    <tr key={f.label}>
                      <td style={{ fontWeight: 700 }}>{f.label}</td>
                      <td style={{ fontFamily: '"IBM Plex Mono", monospace', color: "#185FA5", fontWeight: 600 }}>
                        {f.value}
                      </td>
                      <td>{f.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* GOVERNANCE BOUNDARIES */}
      <section className="entc-section">
        <div className="entc-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Conceptual Boundaries</span>
            <h2 className="entc-display entc-h2">Establish control across connected operations.</h2>
            <p className="entc-lead" style={{ marginBottom: 0 }}>
              Workflow automation, approvals, dynamic forms, identity &amp; access management, audit
              context, master data management, and task coordination around financial decisions.
            </p>
          </div>
          <EnterpriseGovernanceMatrix />
        </div>
      </section>

      {/* THE FOUNDATION OF ENTERPRISE INTELLIGENCE (CARTOGRAPHIC 3D STACK) */}
      <section style={{ paddingTop: "3.5rem", background: "#FAFAFC" }}>
        <div className="entc-wrap" style={{ marginBottom: "1rem" }}>
          <span className="ent-mono-label">3D Cartographic Stack</span>
          <h2 className="entc-display entc-h2">Intelligence begins with connected foundations.</h2>
        </div>
        <IntelligenceStack3D material="cartographic" />
      </section>
    </>
  );
}
