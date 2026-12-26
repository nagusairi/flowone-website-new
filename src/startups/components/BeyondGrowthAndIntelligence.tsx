import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";
import {
  BankReconciliationDashboard,
  FinanceCopilotDashboard,
} from "../../components/startup-visuals/StartupDashboards";
import { IntegrationConvergenceDiagram } from "../../components/startup-visuals/StartupChartsAndDiagrams";
import { VERIFIED_INTEGRATIONS } from "../../data/illustrative-startup-data/startupDataset";

const STAGES = [
  {
    id: "launch",
    title: "Launch",
    subtitle: "Foundational financial discipline",
    items: [
      "Invoicing and receivables",
      "Expense Management",
      "GST workflows",
      "Document Intelligence",
    ],
  },
  {
    id: "grow",
    title: "Grow",
    subtitle: "Coordinated customer & vendor operations",
    items: [
      "Credit Management",
      "Collections",
      "Procurement and Accounts Payable",
      "Bank Reconciliation (via Email & WhatsApp statements)",
      "Inventory Intelligence where relevant",
    ],
  },
  {
    id: "scale",
    title: "Scale",
    subtitle: "Governance, controls & decision intelligence",
    items: [
      "Financial Close and Controls",
      "Workflow Automation and Approvals",
      "Forecasting and Predictive Insights",
      "AI Copilot and Agents",
    ],
  },
];

export function BeyondGrowthAndIntelligence() {
  const [activeStage, setActiveStage] = useState("launch");
  const [selectedInt, setSelectedInt] = useState(VERIFIED_INTEGRATIONS[0].id);
  const currentIntegration =
    VERIFIED_INTEGRATIONS.find((i) => i.id === selectedInt) || VERIFIED_INTEGRATIONS[0];

  return (
    <>
      {/* SECTION 06: ROOM TO GROW */}
      <section className="sf-section sf-section--porcelain">
        <div className="sf-container">
          <div className="sf-reading">
            <FlowoneEyebrow badge="Growth Architecture" title="Room to Grow" />
            <h2 className="sf-display sf-h2">Start where you are. Grow where you&apos;re going.</h2>
            <p className="sf-lead">
              Adopt capabilities progressively as your transaction volume and team structure evolve.
              These stages are illustrative adoption journeys, not fixed commercial packages.
            </p>
          </div>

          <div className="sf-stage-grid" role="tablist" aria-label="Startup Growth Stages">
            {STAGES.map((stage, idx) => {
              const isSelected = stage.id === activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`sf-stage-platform ${isSelected ? "sf-stage-platform--active" : ""}`}
                  onClick={() => setActiveStage(stage.id)}
                >
                  <div
                    style={{
                      fontFamily: '"IBM Plex Mono", monospace',
                      fontSize: "0.75rem",
                      color: isSelected ? "#185FA5" : "#4B5563",
                      marginBottom: "0.4rem",
                    }}
                  >
                    STAGE 0{idx + 1}
                  </div>
                  <h3 className="sf-display sf-h3" style={{ margin: "0 0 0.25rem" }}>
                    {stage.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.95rem", color: "#4B5563" }}>{stage.subtitle}</p>
                  <ul className="sf-stage-list">
                    {stage.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07: INTELLIGENCE WITHOUT BOUNDARIES */}
      <section className="sf-section sf-section--lavender">
        <div className="sf-container">
          <div className="sf-reading" style={{ marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Finance Copilot" title="Intelligence Without Boundaries" />
            <h2 className="sf-display sf-h2">Intelligence belongs inside the workflow.</h2>
            <p className="sf-lead">
              Explore simulated financial questions below. flowOne surfaces relevant context and
              suggests a review action, while your finance team remains in control of every approval.
            </p>
          </div>

          <FinanceCopilotDashboard />
        </div>
      </section>

      {/* SECTION 08: EXISTING SYSTEMS, CONNECTED WORKFLOWS */}
      <section className="sf-section">
        <div className="sf-container">
          <div className="sf-reading" style={{ marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Integrations" title="Connected Without Starting Over" />
            <h2 className="sf-display sf-h2">Your existing systems. More connected workflows.</h2>
            <p className="sf-lead">
              flowOne works alongside supported accounting, business and communication systems,
              helping financial and operational workflows work together. Specific integration scope
              is confirmed during setup.
            </p>
          </div>

          <div className="sf-pill-grid" role="group" aria-label="Verified Integrations">
            {VERIFIED_INTEGRATIONS.map((intItem) => (
              <button
                key={intItem.id}
                type="button"
                aria-pressed={intItem.id === selectedInt}
                className={`sf-pill ${intItem.id === selectedInt ? "sf-pill--active" : ""}`}
                onClick={() => setSelectedInt(intItem.id)}
              >
                {intItem.name}
              </button>
            ))}
          </div>

          <div className="sf-split">
            <IntegrationConvergenceDiagram selectedId={selectedInt} />
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div
                style={{
                  background: "#FAFAFC",
                  border: "1px solid #DCE3EC",
                  borderRadius: "14px",
                  padding: "1.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: "0.75rem",
                    color: "#185FA5",
                    textTransform: "uppercase",
                  }}
                >
                  {currentIntegration.category}
                </div>
                <h3 className="sf-display sf-h3" style={{ marginTop: "0.35rem" }}>
                  {currentIntegration.name}
                </h3>
                <p style={{ margin: 0, fontSize: "1rem", lineHeight: 1.6, color: "#374151" }}>
                  {currentIntegration.summary}
                </p>
              </div>
              <BankReconciliationDashboard />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
