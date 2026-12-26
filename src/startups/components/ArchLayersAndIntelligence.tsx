import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

const LAYERS = [
  {
    id: "launch",
    kicker: "LAYER 01 · LAUNCH",
    title: "Launch",
    summary: "Establish core billing, expense tracking, GST compliance, and document capture.",
    items: [
      "Invoicing and receivables",
      "Expense management",
      "GST compliance",
      "Document intelligence",
    ],
  },
  {
    id: "grow",
    kicker: "LAYER 02 · GROW",
    title: "Grow",
    summary: "Expand into credit oversight, collections, procurement, statement reconciliation, and inventory.",
    items: [
      "Credit management",
      "Collections",
      "Procurement and accounts payable",
      "Bank reconciliation",
      "Inventory intelligence where relevant",
    ],
  },
  {
    id: "scale",
    kicker: "LAYER 03 · SCALE",
    title: "Scale",
    summary: "Add close controls, policy approvals, forecasting, and AI Copilot workflows.",
    items: [
      "Financial close and controls",
      "Workflow automation and approvals",
      "Forecasting and predictive insights",
      "AI Copilot and Agents",
    ],
  },
] as const;

const INTEGRATIONS = [
  {
    name: "Tally",
    role: "Accounting System",
    desc: "Works alongside Tally so operational invoicing, payables, and reconciliation context stay aligned with your accounting books, subject to your setup.",
  },
  {
    name: "Zoho",
    role: "Business & Finance",
    desc: "Supports connected workflows alongside Zoho tools depending on your active modules and accounting configuration.",
  },
  {
    name: "SAP",
    role: "Enterprise ERP",
    desc: "Coexists with SAP environments for growing teams that need structured operational workflows without replacing core ERP records.",
  },
  {
    name: "PayG",
    role: "Payment Rails",
    desc: "Supports payment collection workflows alongside supported payment gateways and invoice follow-ups.",
  },
  {
    name: "Email",
    role: "Intake & Dispatch",
    desc: "Receives supplier invoices and bank statements via email for AI-assisted extraction and reconciliation, and dispatches customer notices.",
  },
  {
    name: "WhatsApp Business",
    role: "Collections & Intake",
    desc: "Supports customer payment reminders and statement/document intake through verified WhatsApp Business channels.",
  },
] as const;

const SCENARIOS = [
  {
    id: "invoices",
    label: "Outstanding invoices requiring attention",
    question: "Which outstanding invoices need attention?",
    info: "INV-2041 (₹1,85,000) is 4 days past due; INV-2048 and INV-2052 are due within 48 hours (Illustrative).",
    ai: "AI-assisted recommendation: Prepare a structured payment follow-up with invoice reference and PDF.",
    human: "Suggested human review action: Finance lead reviews balance and approves WhatsApp Business or Email dispatch.",
  },
  {
    id: "reconciliation",
    label: "Financial transactions requiring reconciliation review",
    question: "Which financial transactions require reconciliation review?",
    info: "Supplier Bill #882 is in Books but missing in GSTR-2B; one Email/WhatsApp statement line has a partial match variance (Illustrative).",
    ai: "AI-assisted recommendation: Present side-by-side GSTR-2B and statement lines with candidate invoice matches.",
    human: "Suggested human review action: Accountant verifies the variance and confirms ITC or ledger action.",
  },
  {
    id: "cash",
    label: "Upcoming cash requirements requiring analysis",
    question: "What upcoming cash requirements should we examine?",
    info: "Upcoming vendor settlements (₹4,10,000) and GST outflow fall within the next 14 days alongside two pending customer receipts (Illustrative).",
    ai: "AI-assisted recommendation: Flag the timing gap and rank top receivable follow-ups by due date.",
    human: "Suggested human review action: Founder or finance manager reviews payout timing and approves collection priority.",
  },
] as const;

export function ArchLayersAndIntelligence() {
  const [activeLayerId, setActiveLayerId] = useState<"launch" | "grow" | "scale">("launch");
  const [activeIntegName, setActiveIntegName] = useState<string>(INTEGRATIONS[0].name);
  const [activeScenarioId, setActiveScenarioId] = useState<string>(SCENARIOS[0].id);

  const activeLayer = LAYERS.find((l) => l.id === activeLayerId) ?? LAYERS[0];
  const activeInteg = INTEGRATIONS.find((i) => i.name === activeIntegName) ?? INTEGRATIONS[0];
  const activeScenario = SCENARIOS.find((s) => s.id === activeScenarioId) ?? SCENARIOS[0];

  return (
    <>
      {/* SECTION 04 — BUILD IN LAYERS */}
      <section className="ap-section ap-bg-soft" id="ap-layers" aria-labelledby="ap-layers-heading">
        <div className="ap-container">
          <div style={{ maxWidth: "760px" }}>
            <FlowoneEyebrow badge="ADOPTION" title="BUILD IN LAYERS" />
            <h2 id="ap-layers-heading" className="ap-h2">
              Start where you are. Grow where you&apos;re going.
            </h2>
            <p className="ap-lead">
              Select Launch, Grow, or Scale to inspect how additional workflows connect onto your financial foundation.
              These are illustrative adoption journeys, not fixed pricing packages.
            </p>
          </div>

          <div className="ap-layer-tabs" role="tablist" aria-label="Illustrative startup layers">
            {LAYERS.map((layer) => (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={activeLayerId === layer.id}
                className="ap-layer-tab"
                onClick={() => setActiveLayerId(layer.id)}
              >
                <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.25rem" }}>
                  {layer.kicker}
                </span>
                <strong className="ap-h2" style={{ fontSize: "2rem", display: "block", margin: 0 }}>
                  {layer.title}
                </strong>
              </button>
            ))}
          </div>

          <div className="ap-layer-panel" role="tabpanel" aria-label={`${activeLayer.title} layer details`}>
            <div className="ap-col-5">
              <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.4rem" }}>
                {activeLayer.kicker}
              </span>
              <h3 className="ap-h3">{activeLayer.summary}</h3>
              <p className="ap-body" style={{ marginTop: "0.5rem" }}>
                Illustrative adoption stage—capabilities are enabled modularly based on operational need.
              </p>
            </div>
            <div className="ap-col-7">
              <div className="ap-records-grid">
                {activeLayer.items.map((item) => (
                  <div key={item} className="ap-record-box is-highlighted" style={{ background: "var(--ap-porcelain)" }}>
                    <strong style={{ fontSize: "0.94rem" }}>{item}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — INTEGRATION ARCHITECTURE */}
      <section className="ap-section ap-bg-white" id="ap-integrations" aria-labelledby="ap-integ-heading">
        <div className="ap-container">
          <div style={{ maxWidth: "760px", marginBottom: "2.5rem" }}>
            <FlowoneEyebrow badge="SYSTEMS" title="INTEGRATION ARCHITECTURE" />
            <h2 id="ap-integ-heading" className="ap-h2">
              Connected without starting over.
            </h2>
            <p className="ap-lead">
              flowOne works alongside supported accounting, business and communication systems, helping financial and
              operational workflows work together. Specific integration scope is confirmed for each business setup.
            </p>
          </div>

          <div className="ap-split-12">
            <div className="ap-col-7">
              <div className="ap-integ-grid" role="group" aria-label="Confirmed integrations">
                {INTEGRATIONS.map((integ) => (
                  <button
                    key={integ.name}
                    type="button"
                    aria-pressed={activeIntegName === integ.name}
                    className={`ap-integ-btn ${activeIntegName === integ.name ? "is-active" : ""}`}
                    onClick={() => setActiveIntegName(integ.name)}
                  >
                    <span className="ap-mono" style={{ fontSize: "0.68rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.25rem" }}>
                      {integ.role}
                    </span>
                    <strong style={{ fontSize: "1rem", color: "var(--ap-ink)" }}>{integ.name}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div className="ap-col-5">
              <div className="ap-panel" aria-live="polite">
                <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.4rem" }}>
                  PATHWAY · {activeInteg.name.toUpperCase()}
                </span>
                <h3 className="ap-h3">{activeInteg.name}</h3>
                <p className="ap-body" style={{ color: "var(--ap-graphite)", marginBottom: "0.85rem" }}>
                  {activeInteg.desc}
                </p>
                <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-muted)" }}>
                  Bank statements arrive via Email or WhatsApp for AI-assisted reconciliation.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — INTELLIGENCE IN THE STRUCTURE */}
      <section className="ap-section ap-bg-porcelain" id="ap-intelligence" aria-labelledby="ap-intel-heading">
        <div className="ap-container">
          <div style={{ maxWidth: "760px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="INTELLIGENCE" title="INTELLIGENCE IN THE STRUCTURE" />
            <h2 id="ap-intel-heading" className="ap-h2">
              Intelligence belongs inside the workflow.
            </h2>
          </div>

          <div className="ap-framework-bar" aria-label="Three-part financial decision framework">
            <div className="ap-framework-step">
              <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-muted)", display: "block" }}>01</span>
              <strong>Financial information</strong>
            </div>
            <div className="ap-framework-step">
              <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-violet)", display: "block" }}>02</span>
              <strong>AI-assisted analysis</strong>
            </div>
            <div className="ap-framework-step">
              <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-blue)", display: "block" }}>03</span>
              <strong>Human review</strong>
            </div>
          </div>

          <div className="ap-split-12">
            <div className="ap-col-5" role="group" aria-label="Illustrative financial scenarios">
              {SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  aria-pressed={activeScenarioId === sc.id}
                  onClick={() => setActiveScenarioId(sc.id)}
                  className={`ap-index-row ${activeScenarioId === sc.id ? "is-active" : ""}`}
                >
                  <span className="ap-index-num">0{idx + 1}</span>
                  <span className="ap-index-title">{sc.label}</span>
                  <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-violet)" }}>
                    {activeScenarioId === sc.id ? "ACTIVE" : "VIEW"}
                  </span>
                </button>
              ))}
            </div>

            <div className="ap-col-7">
              <div className="ap-panel" style={{ background: "var(--ap-white)" }} aria-live="polite">
                <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-violet)", display: "block", marginBottom: "0.4rem" }}>
                  ILLUSTRATIVE SCENARIO
                </span>
                <h3 className="ap-h3">{activeScenario.question}</h3>
                <p className="ap-body" style={{ color: "var(--ap-graphite)", marginBottom: "1rem" }}>
                  {activeScenario.info}
                </p>
                <div className="ap-kv-row">
                  <span style={{ color: "var(--ap-violet)", fontWeight: 700 }}>AI-Assisted</span>
                  <span style={{ textAlign: "right" }}>{activeScenario.ai}</span>
                </div>
                <div className="ap-kv-row">
                  <span style={{ color: "var(--ap-blue)", fontWeight: 700 }}>Human Review</span>
                  <span style={{ textAlign: "right" }}>{activeScenario.human}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
