import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface StageDef {
  id: "launch" | "growth" | "scale";
  kicker: string;
  title: string;
  summary: string;
  connectionNote: string;
  capabilities: string[];
}

const STAGES: StageDef[] = [
  {
    id: "launch",
    kicker: "STAGE 01",
    title: "Launch",
    summary:
      "Establish clean invoicing, GST compliance, expense tracking, and document capture without heavy manual overhead.",
    connectionNote: "Core billing, tax records, and expenses feed one shared transaction record.",
    capabilities: [
      "Receivables and invoicing workflows",
      "GST compliance",
      "Expense management",
      "Document intelligence",
    ],
  },
  {
    id: "growth",
    kicker: "STAGE 02",
    title: "Growth",
    summary:
      "Coordinate customer credit, structured collections, supplier payables, statement reconciliation, and inventory visibility as volume rises.",
    connectionNote: "Receivables, payables, and Email/WhatsApp statement intake connect into operational cash tracking.",
    capabilities: [
      "Credit management",
      "Collections",
      "Procurement and accounts payable",
      "Bank reconciliation",
      "Inventory intelligence, where relevant",
    ],
  },
  {
    id: "scale",
    kicker: "STAGE 03",
    title: "Scale",
    summary:
      "Introduce structured close controls, policy-driven approvals, forecasting, and AI Copilot workflows across teams.",
    connectionNote: "Governance gates, audit lineage, and predictive insights layer onto your established workflows.",
    capabilities: [
      "Financial close and controls",
      "Workflow automation and approvals",
      "Forecasting and predictive insights",
      "AI Copilot and Agents",
    ],
  },
];

export function GrowthJourney() {
  const [activeStageId, setActiveStageId] = useState<StageDef["id"]>("launch");
  const activeStage = STAGES.find((s) => s.id === activeStageId) ?? STAGES[0];

  return (
    <section className="sm-section sm-bg-soft" id="growth-journey" aria-labelledby="growth-journey-heading">
      <div className="sm-container">
        <div className="sm-section-head">
          <div className="sm-section-head-main">
            <FlowoneEyebrow badge="PROGRESSION" title="FROM STARTUP TO SCALE" />
            <h2 id="growth-journey-heading" className="sm-h2">
              Start where you are. Grow where you&apos;re going.
            </h2>
          </div>
          <div className="sm-section-head-side">
            <p className="sm-body">
              Select a stage to see how financial and operational capabilities connect progressively. Capabilities are
              adopted modularly based on your workflow needs—not as rigid packages.
            </p>
          </div>
        </div>

        <div className="sm-stage-tabs" role="tablist" aria-label="Startup growth stages">
          {STAGES.map((stage) => {
            const isSelected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                id={`stage-tab-${stage.id}`}
                aria-selected={isSelected}
                aria-controls={`stage-panel-${stage.id}`}
                className="sm-stage-tab"
                onClick={() => setActiveStageId(stage.id)}
              >
                <span className="sm-stage-tab-kicker">{stage.kicker}</span>
                <span className="sm-stage-tab-title">{stage.title}</span>
              </button>
            );
          })}
        </div>

        <div
          className="sm-stage-panel"
          role="tabpanel"
          id={`stage-panel-${activeStage.id}`}
          aria-labelledby={`stage-tab-${activeStage.id}`}
        >
          <div className="sm-stage-panel-copy">
            <span className="sm-status-pill is-blue" style={{ marginBottom: "0.75rem" }}>
              {activeStage.kicker} · {activeStage.title} Focus
            </span>
            <h3 className="sm-h3">{activeStage.summary}</h3>
            <p className="sm-body" style={{ marginTop: "0.75rem" }}>
              {activeStage.connectionNote}
            </p>
          </div>

          <div className="sm-stage-panel-items">
            {activeStage.capabilities.map((cap) => (
              <div key={cap} className="sm-stage-cap">
                <span className="sm-stage-cap-dot" aria-hidden="true" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
