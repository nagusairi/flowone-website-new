import { useState } from "react";
import {
  DECISION_THEATRE_SCENARIOS,
  DecisionScenario,
  ENT_META,
} from "../../data/illustrative-enterprise-data/enterpriseDataset";
import "./enterprise-visuals.css";

const ALL_DOMAINS = [
  "Customer-to-Cash",
  "Customer credit",
  "Procurement",
  "Payables",
  "Inventory",
  "Cash and banking",
  "Accounting",
  "GST and compliance",
  "Management review",
];

export function DecisionTheatreCanvas({
  scenario,
  onReset,
}: {
  scenario: DecisionScenario;
  onReset?: () => void;
}) {
  const maxBar = Math.max(...scenario.bars.map((b) => b.value), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* 4-Stage Decision Theatre */}
      <div className="ent-exhibit--porcelain" role="region" aria-label="Executive Decision Canvas">
        <div className="ent-exhibit-head">
          <div>
            <span className="ent-mono-label">
              {scenario.code} · Decision Theatre Simulation
            </span>
            <h3 className="ent-exhibit-title">{scenario.label}</h3>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span className="ent-tag ent-tag--violet">Illustrative Analysis</span>
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                style={{
                  padding: "4px 10px",
                  border: "1px solid #DCE3EC",
                  background: "#FFFFFF",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Reset Scenario
              </button>
            )}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <div style={{ padding: "1rem", background: "#FFFFFF", border: "1px solid #DCE3EC" }}>
            <div className="ent-mono-label">Stage 01 · Signal</div>
            <p style={{ margin: "0.45rem 0 0", fontSize: "0.94rem", lineHeight: 1.55 }}>{scenario.signal}</p>
          </div>
          <div style={{ padding: "1rem", background: "#FFFFFF", border: "1px solid #DCE3EC" }}>
            <div className="ent-mono-label">Stage 02 · Context</div>
            <p style={{ margin: "0.45rem 0 0", fontSize: "0.94rem", lineHeight: 1.55 }}>{scenario.context}</p>
          </div>
          <div style={{ padding: "1rem", background: "#FFFFFF", border: "1px solid #DCE3EC" }}>
            <div className="ent-mono-label">Stage 03 · Implication</div>
            <p style={{ margin: "0.45rem 0 0", fontSize: "0.94rem", lineHeight: 1.55 }}>{scenario.implication}</p>
          </div>
          <div style={{ padding: "1rem", background: "#EAF3FC", border: "1px solid #185FA5" }}>
            <div className="ent-mono-label">Stage 04 · Management Review</div>
            <ul style={{ margin: "0.45rem 0 0", paddingLeft: "1.05rem", fontSize: "0.9rem", lineHeight: 1.5 }}>
              {scenario.managementReview.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Adaptive Financial Visualization */}
        <div style={{ padding: "1.25rem", background: "#FFFFFF", border: "1px solid #DCE3EC" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.5rem", marginBottom: "1rem" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: "1rem" }}>{scenario.chartTitle}</div>
              <div style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "11px", color: "#4B5563" }}>
                {scenario.chartPeriod}
              </div>
            </div>
            <span className="ent-tag">{ENT_META.entityName}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {scenario.bars.map((bar) => (
              <div key={bar.label}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "3px" }}>
                  <span style={{ fontWeight: 600 }}>{bar.label}</span>
                  <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 700, color: bar.highlight ? "#B45309" : "#185FA5" }}>
                    {bar.formatted}
                  </span>
                </div>
                <div style={{ height: "10px", background: "#EDF1F7", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${Math.max(6, Math.round((bar.value / maxBar) * 100))}%`,
                      height: "100%",
                      background: bar.highlight ? "#D97706" : "#185FA5",
                      transition: "width 280ms ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="ent-note" style={{ marginBottom: 0 }}>
            Assumption: {scenario.chartAssumption} ({ENT_META.disclaimer})
          </p>
        </div>
      </div>

      {/* Beyond the Immediate Signal */}
      <div className="ent-exhibit" role="region" aria-label="Affected Enterprise Domains">
        <div className="ent-exhibit-head">
          <div>
            <span className="ent-mono-label">Downstream Dependencies</span>
            <h4 className="ent-exhibit-title">Domains Connected to {scenario.label}</h4>
          </div>
          <span className="ent-tag">{scenario.affectedDomains.length} Highlighted</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "0.6rem" }}>
          {ALL_DOMAINS.map((dom) => {
            const active = scenario.affectedDomains.includes(dom);
            return (
              <div
                key={dom}
                style={{
                  padding: "0.75rem 0.9rem",
                  border: `1.5px solid ${active ? "#185FA5" : "#DCE3EC"}`,
                  background: active ? "#EAF3FC" : "#FAFAFC",
                  color: active ? "#101828" : "#64748B",
                  fontWeight: active ? 700 : 500,
                  fontSize: "0.88rem",
                }}
              >
                {dom}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function EnterprisePrioritySelector({
  onPrioritiesChange,
}: {
  onPrioritiesChange?: (list: string[]) => void;
}) {
  const OPTIONS = [
    "Receivables and collections",
    "Credit management",
    "GST reconciliation",
    "Cash visibility and reconciliation",
    "Procurement and supplier obligations",
    "Inventory intelligence",
    "Financial close and controls",
  ];
  const [selected, setSelected] = useState<string[]>([
    "Receivables and collections",
    "GST reconciliation",
  ]);

  const toggle = (item: string) => {
    const next = selected.includes(item)
      ? selected.filter((x) => x !== item)
      : [...selected, item];
    setSelected(next);
    if (onPrioritiesChange) onPrioritiesChange(next);
  };

  return (
    <div className="ent-exhibit--porcelain" role="region" aria-label="Enterprise Requirement Selector">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Discussion Agenda Builder · Local Only</span>
          <h4 className="ent-exhibit-title">Begin With the Financial Challenges That Matter Most</h4>
        </div>
        <span className="ent-tag">{selected.length} Selected</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.25rem" }}>
        {OPTIONS.map((opt) => {
          const isOn = selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={isOn}
              onClick={() => toggle(opt)}
              style={{
                padding: "0.5rem 0.9rem",
                border: `1px solid ${isOn ? "#185FA5" : "#DCE3EC"}`,
                background: isOn ? "#185FA5" : "#FFFFFF",
                color: isOn ? "#FFFFFF" : "#1F2937",
                fontSize: "0.86rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {isOn ? "✓ " : ""}{opt}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "1rem", background: "#FFFFFF", border: "1px solid #DCE3EC" }}>
        <div className="ent-mono-label" style={{ marginBottom: "0.35rem" }}>
          Proposed Discussion Agenda
        </div>
        <p style={{ margin: 0, fontSize: "0.95rem", color: "#1F2937", lineHeight: 1.6 }}>
          {selected.length > 0
            ? `Priorities selected for evaluation: ${selected.join(" · ")}.`
            : "Select one or more financial priorities above to prepare a discussion agenda."}
        </p>
      </div>
    </div>
  );
}

export function DefaultDecisionTheatrePreview() {
  const [scenarioId, setScenarioId] = useState(DECISION_THEATRE_SCENARIOS[0].id);
  const active =
    DECISION_THEATRE_SCENARIOS.find((s) => s.id === scenarioId) || DECISION_THEATRE_SCENARIOS[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }} role="tablist" aria-label="Decision Theatre Scenarios">
        {DECISION_THEATRE_SCENARIOS.map((sc) => {
          const isOn = sc.id === scenarioId;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={isOn}
              onClick={() => setScenarioId(sc.id)}
              style={{
                padding: "0.48rem 0.85rem",
                border: `1px solid ${isOn ? "#185FA5" : "#DCE3EC"}`,
                background: isOn ? "#185FA5" : "#FFFFFF",
                color: isOn ? "#FFFFFF" : "#1F2937",
                fontSize: "0.84rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {sc.code}: {sc.label}
            </button>
          );
        })}
      </div>
      <DecisionTheatreCanvas
        scenario={active}
        onReset={() => setScenarioId(DECISION_THEATRE_SCENARIOS[0].id)}
      />
    </div>
  );
}
