import { EnterpriseExecutiveBrief } from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";
import { EnterpriseIntegrationExhibit } from "../../components/enterprise-visuals/EnterpriseExhibits";

const AI_CAPABILITIES = [
  {
    name: "AI Finance Copilot",
    note: "Synthesises open receivables, payables, and reconciliation priorities for leadership review.",
  },
  {
    name: "AI Credit Analyst",
    note: "Highlights customer exposure against limits and overdue ageing before order release.",
  },
  {
    name: "Collections Agent",
    note: "Drafts contextual follow-up reminders tied to invoice history; requires team authorization.",
  },
  {
    name: "Procurement Assistant",
    note: "Flags PO-to-invoice variances and missing GSTR-2B reflections in supplier bills.",
  },
  {
    name: "Document Intelligence",
    note: "Extracts structured line items and tax fields from invoices, bills, and statements.",
  },
  {
    name: "Forecasting & Predictive Insights",
    note: "Models expected cash movements from open receivables and scheduled supplier obligations.",
  },
];

export function EntBriefAiAndIntegration() {
  return (
    <>
      {/* CHAPTER — EXECUTIVE DECISION INTELLIGENCE */}
      <section id="enterprise-intelligence" className="enta-chapter">
        <div className="enta-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="enta-kicker">Executive Decision Intelligence</span>
            <h2 className="enta-display enta-h2">Move from information to informed decisions.</h2>
          </div>

          <EnterpriseExecutiveBrief />
        </div>
      </section>

      {/* CHAPTER — AI FOR ENTERPRISE FINANCE */}
      <section className="enta-chapter enta-chapter--porcelain">
        <div className="enta-wrap">
          <div className="enta-double-page">
            <div>
              <span className="enta-kicker">Embedded Intelligence</span>
              <h2 className="enta-display enta-h2">Intelligence embedded in the work.</h2>
              <p className="enta-lead">
                AI capabilities in flowOne identify exceptions, surface supporting context, and
                recommend review actions—leaving final financial authorization with your
                designated teams.
              </p>
            </div>

            <div className="ent-exhibit">
              <div className="ent-exhibit-head">
                <div>
                  <span className="ent-mono-label">Annotated Analytical Brief</span>
                  <h3 className="ent-exhibit-title">Validated AI Capabilities</h3>
                </div>
                <span className="ent-tag ent-tag--violet">Human-in-the-Loop</span>
              </div>
              <div className="ent-table-wrap">
                <table className="ent-table">
                  <thead>
                    <tr>
                      <th>Capability</th>
                      <th>Analytical Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AI_CAPABILITIES.map((cap) => (
                      <tr key={cap.name}>
                        <td style={{ fontWeight: 700 }}>{cap.name}</td>
                        <td>{cap.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER — INTEGRATION AND COEXISTENCE */}
      <section id="integration" className="enta-chapter">
        <div className="enta-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="enta-kicker">Systems Architecture</span>
            <h2 className="enta-display enta-h2">
              Extend your existing systems. Connect your financial operations.
            </h2>
          </div>

          <EnterpriseIntegrationExhibit />
        </div>
      </section>
    </>
  );
}
