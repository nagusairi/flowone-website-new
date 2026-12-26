import { DecisionScenario } from "../../data/illustrative-enterprise-data/enterpriseDataset";
import { EnterpriseGovernanceMatrix } from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";
import { IntelligenceStack3D } from "../../components/enterprise-visuals/IntelligenceStack3D";
import { RolePerspectiveExhibit } from "../../components/enterprise-visuals/EnterpriseExhibits";

export function EntEGovernanceStackAndAi({ scenario }: { scenario: DecisionScenario }) {
  return (
    <>
      {/* FINANCIAL OPERATIONS IN CONTEXT */}
      <section className="ente-section ente-section--porcelain">
        <div className="ente-wrap">
          <div className="ente-split">
            <div>
              <span className="ent-mono-label">Operations in Context</span>
              <h2 className="ente-display ente-h2">Bring the relevant financial information together.</h2>
              <p className="ente-lead">
                For <strong>{scenario.label}</strong>, flowOne connects the relevant operational
                records and solution workflows while keeping full platform capabilities accessible.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                {scenario.capabilities.map((cap) => (
                  <a key={cap.name} href={cap.href} className="ente-btn-secondary">
                    {cap.name} →
                  </a>
                ))}
              </div>
            </div>

            <div className="ent-exhibit">
              <div className="ent-exhibit-head">
                <div>
                  <span className="ent-mono-label">Marketing Demonstration · AI Finance Copilot</span>
                  <h3 className="ent-exhibit-title">{scenario.copilotQuestion}</h3>
                </div>
                <span className="ent-tag ent-tag--violet">Simulated Response</span>
              </div>
              <p style={{ margin: "0 0 1rem", fontSize: "1rem", lineHeight: 1.6, color: "#1F2937" }}>
                {scenario.copilotAnswer}
              </p>
              <div style={{ fontSize: "0.84rem", color: "#4B5563" }}>
                AI-assisted interpretation grounded in the shared fictional dataset; final decision
                authorization remains with your finance team.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GOVERNANCE AND MANAGEMENT REVIEW */}
      <section className="ente-section">
        <div className="ente-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Governance &amp; Review</span>
            <h2 className="ente-display ente-h2">
              Intelligence supports decisions. Governance provides the context.
            </h2>
          </div>
          <EnterpriseGovernanceMatrix />
        </div>
      </section>

      {/* THE ANATOMY OF AN ENTERPRISE DECISION (SCENARIO-AWARE 3D STACK) */}
      <section style={{ paddingTop: "3.5rem", background: "#FAFAFC" }}>
        <div className="ente-wrap" style={{ marginBottom: "1rem" }}>
          <span className="ent-mono-label">Anatomy of an Enterprise Decision</span>
          <h2 className="ente-display ente-h2">
            Better-informed decisions begin with connected foundations.
          </h2>
        </div>
        <IntelligenceStack3D material="optical" />
      </section>

      {/* EXECUTIVE PERSPECTIVES */}
      <section className="ente-section">
        <div className="ente-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Persona Perspectives</span>
            <h2 className="ente-display ente-h2">Different responsibilities. Relevant perspectives.</h2>
          </div>
          <RolePerspectiveExhibit />
        </div>
      </section>
    </>
  );
}
