import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  DECISION_THEATRE_SCENARIOS,
  DecisionScenario,
} from "../../data/illustrative-enterprise-data/enterpriseDataset";
import { DecisionTheatreCanvas } from "../../components/enterprise-visuals/EnterpriseDecisionTheatre";

interface HeroProps {
  onDemo: () => void;
  scenario: DecisionScenario;
  onSelectScenario: (id: string) => void;
}

export function EntEHeroAndTheatre({ onDemo, scenario, onSelectScenario }: HeroProps) {
  return (
    <>
      {/* HERO — A CONNECTED VIEW */}
      <section className="ente-hero">
        <div className="ente-wrap">
          <div className="ente-hero-grid">
            <div>
              <FlowoneEyebrow badge="Decision Theatre" title="The Executive Decision Theatre" />
              <h1 className="ente-display ente-hero-title">
                Every decision begins with a <span>connected view.</span>
              </h1>
              <p className="ente-lead">
                Bring financial signals, operational context and enterprise intelligence together —
                so your teams can understand what matters before deciding what comes next.
              </p>
              <div className="ente-cta-row">
                <a href="#ente-theatre" className="ente-btn-primary">
                  Explore a business scenario →
                </a>
                <button type="button" className="ente-btn-secondary" onClick={onDemo}>
                  Discuss your enterprise requirements
                </button>
              </div>
            </div>

            <div className="ent-exhibit--porcelain" role="region" aria-label="Active Executive Signal Preview">
              <div className="ent-exhibit-head">
                <div>
                  <span className="ent-mono-label">{scenario.code} · Active Signal</span>
                  <h2 className="ent-exhibit-title">{scenario.label}</h2>
                </div>
                <span className="ent-tag ent-tag--violet">Illustrative</span>
              </div>
              <p style={{ margin: "0 0 1rem", fontSize: "1.02rem", fontWeight: 600, color: "#101828", lineHeight: 1.55 }}>
                {scenario.signal}
              </p>
              <p style={{ margin: "0 0 1rem", fontSize: "0.94rem", color: "#374151", lineHeight: 1.55 }}>
                {scenario.implication}
              </p>
              <a href="#ente-theatre" style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "0.8rem", color: "#185FA5", fontWeight: 600, textDecoration: "none" }}>
                Inspect 4-stage Decision Canvas ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY SCENARIO SELECTOR */}
      <div className="ente-scenario-bar" role="region" aria-label="Enterprise Situation Selector">
        <div className="ente-wrap">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.45rem" }} role="tablist" aria-label="Enterprise Scenarios">
            <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "0.72rem", color: "#4B5563", marginRight: "0.35rem" }}>
              SITUATION:
            </span>
            {DECISION_THEATRE_SCENARIOS.map((sc) => {
              const active = sc.id === scenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectScenario(sc.id)}
                  style={{
                    padding: "0.42rem 0.85rem",
                    border: `1px solid ${active ? "#185FA5" : "#DCE3EC"}`,
                    background: active ? "#185FA5" : "#FAFAFC",
                    color: active ? "#FFFFFF" : "#1F2937",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {sc.code}: {sc.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION — THE EXECUTIVE DECISION CANVAS */}
      <section id="ente-theatre" className="ente-section">
        <div className="ente-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">What Requires Your Attention Today?</span>
            <h2 className="ente-display ente-h2">
              {scenario.code} — {scenario.label}
            </h2>
          </div>

          <DecisionTheatreCanvas
            scenario={scenario}
            onReset={() => onSelectScenario(DECISION_THEATRE_SCENARIOS[0].id)}
          />
        </div>
      </section>
    </>
  );
}
