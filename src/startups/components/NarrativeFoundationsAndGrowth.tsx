import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

const LAUNCH_SCALE = [
  {
    id: "launch",
    title: "Launch",
    summary: "Establish core invoicing, expenses, GST workflows, and document intelligence.",
    items: ["Invoicing and receivables", "Expense management", "GST workflows", "Document intelligence"],
  },
  {
    id: "grow",
    title: "Grow",
    summary: "Introduce credit oversight, collections, procurement, statement reconciliation, and inventory.",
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
    desc: "Works alongside Tally so invoicing, payables, and reconciliation stay aligned with your accounting setup.",
  },
  {
    name: "Zoho",
    desc: "Connects with supported Zoho business and finance workflows depending on your active configuration.",
  },
  {
    name: "SAP",
    desc: "Coexists with SAP environments for growing teams that want connected operational workflows.",
  },
  {
    name: "PayG",
    desc: "Supports payment collection workflows alongside supported payment gateways.",
  },
  {
    name: "Email",
    desc: "Receives supplier invoices and bank statements via email for AI-assisted reconciliation and dispatches notices.",
  },
  {
    name: "WhatsApp Business",
    desc: "Supports customer payment reminders and statement/document intake through verified WhatsApp Business.",
  },
] as const;

const INTEL_QUESTIONS = [
  {
    id: "overdue",
    q: "Which outstanding invoices need attention?",
    info: "INV-2041 (₹1,85,000) is 4 days past due; INV-2048 and INV-2052 are due within 48 hours (Illustrative).",
    analysis: "AI-assisted analysis: Groups open invoices by due-date urgency and recent customer communication.",
    action: "Suggested review action: Finance lead reviews balance and approves WhatsApp Business or Email reminder.",
  },
  {
    id: "recon",
    q: "Which transactions require reconciliation review?",
    info: "Supplier Bill #882 appears in Books but is missing in GSTR-2B; one Email/WhatsApp statement line has a variance (Illustrative).",
    analysis: "AI-assisted analysis: Highlights Books vs. GSTR-2B mismatches and probable statement matches.",
    action: "Suggested review action: Accountant verifies the variance and confirms ITC or ledger action.",
  },
  {
    id: "cash",
    q: "What upcoming cash requirements should we examine?",
    info: "Scheduled vendor settlements (₹4,10,000) and GST outflow coincide with two pending customer receipts (Illustrative).",
    analysis: "AI-assisted analysis: Compares expected inflows against upcoming payables over the next 14 days.",
    action: "Suggested review action: Founder or finance manager prioritises collections before payout run.",
  },
] as const;

export function NarrativeFoundationsAndGrowth() {
  const [stageId, setStageId] = useState<"launch" | "grow" | "scale">("launch");
  const [integName, setIntegName] = useState<string>(INTEGRATIONS[0].name);
  const [intelId, setIntelId] = useState<string>(INTEL_QUESTIONS[0].id);

  const activeStage = LAUNCH_SCALE.find((s) => s.id === stageId) ?? LAUNCH_SCALE[0];
  const activeInteg = INTEGRATIONS.find((i) => i.name === integName) ?? INTEGRATIONS[0];
  const activeIntel = INTEL_QUESTIONS.find((q) => q.id === intelId) ?? INTEL_QUESTIONS[0];

  return (
    <>
      {/* SECTION FOUR — FINANCIAL FOUNDATIONS */}
      <section className="gn-section gn-bg-porcelain" id="gn-foundations" aria-labelledby="gn-foundations-heading">
        <div className="gn-container">
          <div style={{ maxWidth: "740px", marginBottom: "2.5rem" }}>
            <FlowoneEyebrow badge="CAPABILITIES" title="FINANCIAL FOUNDATIONS" />
            <h2 id="gn-foundations-heading" className="gn-h2">
              Build financial discipline into the way you work.
            </h2>
          </div>

          {[
            {
              title: "Financial visibility",
              headline: "Know where you stand.",
              copy: "Connect relevant receivables, payables, cash information and financial insights.",
              metricLabel: "Illustrative Net Position",
              metricVal: "+₹7,35,000",
              flip: false,
            },
            {
              title: "GST and compliance",
              headline: "Make GST less complicated.",
              copy: "Support the review of reconciliation exceptions, input tax credit information and filing workflows.",
              metricLabel: "Books vs. GSTR-2B",
              metricVal: "42 Matched · 1 Exception",
              flip: true,
            },
            {
              title: "Procurement and expenses",
              headline: "Keep business spending organised.",
              copy: "Connect supplier management, procurement, accounts payable and expense management.",
              metricLabel: "Supplier Invoice #319",
              metricVal: "PO Linked · Review Ready",
              flip: false,
            },
            {
              title: "Document intelligence",
              headline: "Reduce repetitive document work.",
              copy: "Use AI-powered document intelligence to extract information and support financial workflows.",
              metricLabel: "Extraction Status",
              metricVal: "GSTIN & Lines · Needs Review",
              flip: true,
            },
            {
              title: "Communication and collaboration",
              headline: "Keep the conversation connected.",
              copy: "Use relevant flowOne communication and collaboration capabilities to coordinate financial work.",
              metricLabel: "Channels",
              metricVal: "WhatsApp Business & Email",
              flip: false,
            },
          ].map((item) => (
            <article key={item.title} className={`gn-alt-row ${item.flip ? "is-flipped" : ""}`}>
              <div className="gn-alt-copy">
                <span className="gn-mono" style={{ fontSize: "0.72rem", color: "var(--gn-blue)", display: "block", marginBottom: "0.35rem" }}>
                  {item.title.toUpperCase()}
                </span>
                <h3 className="gn-h3">{item.headline}</h3>
                <p className="gn-body" style={{ marginBottom: "0.85rem" }}>
                  {item.copy}
                </p>
                <a href="#gn-launch-scale" className="gn-mono" style={{ fontSize: "0.76rem", color: "var(--gn-blue)", fontWeight: 600 }}>
                  See how it scales →
                </a>
              </div>
              <div className="gn-alt-viz">
                <div className="gn-canvas-card" style={{ padding: "1.25rem 1.5rem" }}>
                  <div className="gn-kv-row">
                    <span>{item.metricLabel}</span>
                    <strong className="gn-mono" style={{ color: "var(--gn-blue)" }}>
                      {item.metricVal}
                    </strong>
                  </div>
                  <span className="gn-mono" style={{ fontSize: "0.68rem", color: "var(--gn-muted)" }}>
                    Illustrative workflow view
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CHAPTER FIVE — FROM LAUNCH TO SCALE */}
      <section className="gn-section gn-bg-white" id="gn-launch-scale" aria-labelledby="gn-ls-heading">
        <div className="gn-container">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="GROWTH" title="FROM LAUNCH TO SCALE" />
            <h2 id="gn-ls-heading" className="gn-h2">
              Start where you are. Grow where you&apos;re going.
            </h2>
            <p className="gn-lead">
              Select a stage to inspect how workflows expand naturally—illustrative adoption journeys, not fixed
              subscription plans.
            </p>
          </div>

          <div className="gn-stage-tabs" role="tablist" aria-label="Launch, Grow, and Scale stages">
            {LAUNCH_SCALE.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={stageId === s.id}
                onClick={() => setStageId(s.id)}
                className={`gn-step-btn ${stageId === s.id ? "is-active" : ""}`}
              >
                <strong className="gn-h2" style={{ fontSize: "2rem", display: "block", marginBottom: "0.25rem" }}>
                  {s.title}
                </strong>
                <span className="gn-body">{s.summary}</span>
              </button>
            ))}
          </div>

          <div className="gn-canvas-card" style={{ marginTop: "1.25rem" }} role="tabpanel" aria-label={`${activeStage.title} stage capabilities`}>
            <span className="gn-mono" style={{ fontSize: "0.72rem", color: "var(--gn-blue)", display: "block", marginBottom: "0.75rem" }}>
              {activeStage.title.toUpperCase()} STAGE · ILLUSTRATIVE WORKFLOWS
            </span>
            <div className="gn-integ-grid">
              {activeStage.items.map((cap) => (
                <div
                  key={cap}
                  style={{
                    padding: "0.85rem 1rem",
                    borderRadius: "8px",
                    background: "var(--gn-porcelain)",
                    border: "1px solid var(--gn-border)",
                    fontWeight: 700,
                    fontSize: "0.92rem",
                  }}
                >
                  {cap}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION SIX — CONNECTED WITHOUT STARTING OVER */}
      <section className="gn-section gn-bg-soft" id="gn-integrations" aria-labelledby="gn-integ-heading">
        <div className="gn-container">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="ECOSYSTEM" title="CONNECTED WITHOUT STARTING OVER" />
            <h2 id="gn-integ-heading" className="gn-h2">
              Your existing systems. More connected workflows.
            </h2>
            <p className="gn-lead">
              flowOne works alongside supported accounting, business and communication systems to help financial and
              operational workflows work together.
            </p>
          </div>

          <div className="gn-story-grid">
            <div className="gn-story-steps" style={{ gridColumn: "span 7" }}>
              <div className="gn-integ-grid" role="group" aria-label="Confirmed integration systems">
                {INTEGRATIONS.map((integ) => (
                  <button
                    key={integ.name}
                    type="button"
                    aria-pressed={integName === integ.name}
                    onClick={() => setIntegName(integ.name)}
                    className={`gn-step-btn ${integName === integ.name ? "is-active" : ""}`}
                  >
                    <strong>{integ.name}</strong>
                  </button>
                ))}
              </div>
            </div>
            <div className="gn-story-sticky" style={{ gridColumn: "span 5", position: "static" }}>
              <div className="gn-canvas-card" aria-live="polite">
                <span className="gn-mono" style={{ fontSize: "0.72rem", color: "var(--gn-blue)", display: "block", marginBottom: "0.35rem" }}>
                  VERIFIED SYSTEM · {activeInteg.name.toUpperCase()}
                </span>
                <h3 className="gn-h3">{activeInteg.name}</h3>
                <p className="gn-body" style={{ color: "var(--gn-graphite)" }}>
                  {activeInteg.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER SIX — THE INTELLIGENCE MOMENT */}
      <section className="gn-section gn-bg-ice" id="gn-intelligence" aria-labelledby="gn-intel-heading">
        <div className="gn-container">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="INTELLIGENCE" title="THE INTELLIGENCE MOMENT" />
            <h2 id="gn-intel-heading" className="gn-h2">
              From financial information to informed decisions.
            </h2>
          </div>

          <div className="gn-story-grid">
            <div className="gn-story-steps">
              {INTEL_QUESTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={intelId === item.id}
                  onClick={() => setIntelId(item.id)}
                  className={`gn-step-btn ${intelId === item.id ? "is-active" : ""}`}
                >
                  <strong style={{ fontSize: "0.98rem" }}>{item.q}</strong>
                </button>
              ))}
            </div>
            <div className="gn-story-sticky" style={{ position: "static" }}>
              <div className="gn-canvas-card" aria-live="polite">
                <span className="gn-mono" style={{ fontSize: "0.72rem", color: "var(--gn-violet)", display: "block", marginBottom: "0.4rem" }}>
                  ILLUSTRATIVE AI-ASSISTED REVIEW
                </span>
                <h3 className="gn-h3">{activeIntel.q}</h3>
                <p className="gn-body" style={{ color: "var(--gn-graphite)", marginBottom: "1rem" }}>
                  {activeIntel.info}
                </p>
                <div className="gn-kv-row">
                  <span style={{ color: "var(--gn-violet)", fontWeight: 700 }}>Analysis</span>
                  <span style={{ textAlign: "right" }}>{activeIntel.analysis}</span>
                </div>
                <div className="gn-kv-row">
                  <span style={{ color: "var(--gn-blue)", fontWeight: 700 }}>Human Decision</span>
                  <span style={{ textAlign: "right" }}>{activeIntel.action}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
