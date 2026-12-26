import {
  EnterpriseExecutiveBrief,
  EnterpriseGovernanceMatrix,
} from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";
import { RolePerspectiveExhibit } from "../../components/enterprise-visuals/EnterpriseExhibits";

export function EntBGovernanceAiAndRoles() {
  return (
    <>
      {/* GOVERNANCE LAYER */}
      <section className="entb-section entb-section--porcelain">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Layer 04 · Governance & Controls</span>
            <h2 className="entb-display entb-h2">Bring control into the flow of work.</h2>
            <p className="entb-lead" style={{ marginBottom: 0 }}>
              Workflow automation, approvals, dynamic forms, task management, master data,
              identity &amp; access management, and audit context connected to financial records.
            </p>
          </div>
          <EnterpriseGovernanceMatrix />
        </div>
      </section>

      {/* ENTERPRISE INTELLIGENCE LAYER */}
      <section className="entb-section entb-section--lavender">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Layer 05 · Enterprise Intelligence</span>
            <h2 className="entb-display entb-h2">
              See the wider implications of every financial signal.
            </h2>
          </div>
          <EnterpriseExecutiveBrief />
        </div>
      </section>

      {/* ENTERPRISE OVERSIGHT */}
      <section className="entb-section">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Executive Oversight</span>
            <h2 className="entb-display entb-h2">
              Different responsibilities. Shared financial context.
            </h2>
          </div>
          <RolePerspectiveExhibit />
        </div>
      </section>

      {/* CONNECTED COLLABORATION */}
      <section className="entb-section entb-section--porcelain">
        <div className="entb-wrap">
          <div className="entb-split">
            <div>
              <span className="ent-mono-label">Connected Collaboration</span>
              <h2 className="entb-display entb-h2">
                Keep communication connected to business activity.
              </h2>
              <p className="entb-lead" style={{ marginBottom: 0 }}>
                Connect Email, WhatsApp Business, flowOne Connect, Communication Hub, notes,
                document sharing, and collaborative tasks directly to underlying business records.
              </p>
            </div>

            <div className="ent-exhibit">
              <div className="ent-table-wrap">
                <table className="ent-table">
                  <thead>
                    <tr>
                      <th>Record</th>
                      <th>Conversation &amp; Task Context</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 700 }}>
                        ENT-INV-9041
                      </td>
                      <td>
                        WhatsApp Business &amp; Email follow-up linked to West Zone Distribution
                        credit hold task.
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 700 }}>
                        AP-7741
                      </td>
                      <td>
                        Procurement &amp; Finance Controller notes attached to PO-4410 rate variance
                        approval.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
