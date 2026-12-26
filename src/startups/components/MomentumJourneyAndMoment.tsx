import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

const GROWTH_PLATFORMS = [
  {
    id: "launch",
    kicker: "STAGE 01 · LAUNCH",
    title: "Launch",
    lead: "Establish foundational financial workflows.",
    items: [
      "Invoicing and receivables",
      "GST workflows",
      "Expense management",
      "Document intelligence",
    ],
  },
  {
    id: "grow",
    kicker: "STAGE 02 · GROW",
    title: "Grow",
    lead: "Introduce additional connected financial and operational capabilities.",
    items: [
      "Credit Management",
      "Collections",
      "Procurement and accounts payable",
      "Bank reconciliation",
      "Inventory Intelligence, where relevant",
    ],
  },
  {
    id: "scale",
    kicker: "STAGE 03 · SCALE",
    title: "Scale",
    lead: "Support increasing operational complexity and financial oversight.",
    items: [
      "Financial Close and Controls",
      "Workflow Automation and Approvals",
      "Forecasting and Predictive Insights",
      "AI Copilot and Agents",
    ],
  },
] as const;

const INTEGRATIONS = [
  { name: "Tally", detail: "Accounting & ledger sync" },
  { name: "Zoho", detail: "Finance & records" },
  { name: "SAP", detail: "Enterprise coexistence" },
  { name: "PayG", detail: "Payment rails" },
  { name: "Email", detail: "Statement & invoice intake" },
  { name: "WhatsApp Business", detail: "Follow-ups & intake" },
] as const;

const MOMENTS = [
  {
    id: "invoices",
    q: "Which outstanding invoices need attention?",
    data: "INV-2041 (₹1,85,000) is 4 days past due; INV-2048 and INV-2052 are due within 48 hours (Illustrative).",
    action: "Suggested review action: Prepare a customer reminder with invoice PDF for WhatsApp Business or Email.",
  },
  {
    id: "transactions",
    q: "Which financial transactions require review?",
    data: "Supplier Bill #882 appears in Books but is missing in GSTR-2B; one statement entry has a partial amount variance (Illustrative).",
    action: "Suggested review action: Inspect side-by-side GSTR-2B and statement intake lines before ledger confirmation.",
  },
  {
    id: "cash",
    q: "What upcoming cash requirements should we examine?",
    data: "Scheduled supplier payables (₹4,10,000) and upcoming GST outflow coincide with two pending customer receipts (Illustrative).",
    action: "Suggested review action: Prioritise top two receivable follow-ups before approving upcoming payouts.",
  },
] as const;

export function MomentumJourneyAndMoment() {
  const [activeStage, setActiveStage] = useState<"launch" | "grow" | "scale">("launch");
  const [activeMomentId, setActiveMomentId] = useState<string>(MOMENTS[0].id);
  const currentMoment = MOMENTS.find((m) => m.id === activeMomentId) ?? MOMENTS[0];

  return (
    <>
      {/* SECTION 04 — THE GROWTH JOURNEY */}
      <section className="me-section me-bg-soft" id="me-growth-journey" aria-labelledby="me-growth-heading">
        <div className="me-container">
          <div style={{ maxWidth: "780px" }}>
            <FlowoneEyebrow badge="GROWTH" title="THE GROWTH JOURNEY" />
            <h2 id="me-growth-heading" className="me-h2">
              Start where you are. Grow where you&apos;re going.
            </h2>
            <p className="me-lead">
              Three illustrative adoption stages connected by the ascending flow. Enable capabilities as your business
              needs evolve—without rigid subscription bundles.
            </p>
          </div>

          <div className="me-platforms-tabs" role="tablist" aria-label="Illustrative startup adoption stages">
            {GROWTH_PLATFORMS.map((platform) => {
              const selected = activeStage === platform.id;
              return (
                <button
                  key={platform.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="me-platform-card"
                  onClick={() => setActiveStage(platform.id)}
                >
                  <span className="me-mono" style={{ fontSize: "0.72rem", color: "var(--me-blue)", display: "block", marginBottom: "0.35rem" }}>
                    {platform.kicker}
                  </span>
                  <strong className="me-h2" style={{ fontSize: "2.25rem", display: "block", marginBottom: "0.4rem" }}>
                    {platform.title}
                  </strong>
                  <p className="me-body" style={{ color: "var(--me-graphite)" }}>
                    {platform.lead}
                  </p>
                  <ul className="me-platform-list">
                    {platform.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05 — CONNECTED WITHOUT STARTING OVER */}
      <section className="me-section me-bg-white" id="me-integrations" aria-labelledby="me-integ-heading">
        <div className="me-container">
          <div style={{ maxWidth: "760px" }}>
            <FlowoneEyebrow badge="INTEGRATIONS" title="CONNECTED WITHOUT STARTING OVER" />
            <h2 id="me-integ-heading" className="me-h2">
              Your existing systems. More connected workflows.
            </h2>
            <p className="me-lead">
              flowOne works alongside supported accounting, business and communication systems, helping financial and
              operational workflows work together. Specific integration requirements depend on your business setup.
            </p>
          </div>

          <div className="me-converge-strip" aria-label="Verified integrations and communication channels">
            {INTEGRATIONS.map((integ) => (
              <div key={integ.name} className="me-converge-node">
                <strong style={{ display: "block", fontSize: "1rem", color: "var(--me-ink)" }}>{integ.name}</strong>
                <span className="me-mono" style={{ fontSize: "0.7rem", color: "var(--me-muted)" }}>
                  {integ.detail}
                </span>
              </div>
            ))}
          </div>

          <div className="me-converge-hub">
            <div>
              <strong style={{ fontSize: "1rem", display: "block" }}>
                Single Operational Flow · Coexists with Your Accounting System
              </strong>
              <span style={{ fontSize: "0.86rem", color: "#CBD5E1" }}>
                Email &amp; WhatsApp statement intake → AI-assisted reconciliation → Human-reviewed posting
              </span>
            </div>
            <span className="me-mono" style={{ fontSize: "0.74rem", color: "#93C5FD" }}>
              Supported Ecosystem
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 06 — THE INTELLIGENCE MOMENT */}
      <section className="me-section me-bg-ice" id="me-intelligence-moment" aria-labelledby="me-moment-heading">
        <div className="me-container">
          <div style={{ maxWidth: "760px" }}>
            <FlowoneEyebrow badge="AI COPILOT" title="THE INTELLIGENCE MOMENT" />
            <h2 id="me-moment-heading" className="me-h2">
              Intelligence that supports your next decision.
            </h2>
            <p className="me-lead">
              Explore one AI-assisted financial question at a time. AI surfaces context and suggested next steps; your
              finance team remains responsible for every decision.
            </p>
          </div>

          <div className="me-moment-shell">
            <div className="me-moment-questions" role="group" aria-label="Select a financial question">
              {MOMENTS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={activeMomentId === m.id}
                  className="me-moment-q"
                  onClick={() => setActiveMomentId(m.id)}
                >
                  {m.q}
                </button>
              ))}
            </div>

            <div className="me-moment-stage" aria-live="polite">
              <span className="me-mono" style={{ fontSize: "0.72rem", color: "var(--me-violet)", display: "block", marginBottom: "0.5rem" }}>
                ILLUSTRATIVE COPILOT REVIEW
              </span>
              <h3 className="me-h3">{currentMoment.q}</h3>
              <p className="me-body" style={{ color: "var(--me-graphite)", marginBottom: "1.25rem" }}>
                {currentMoment.data}
              </p>
              <div
                style={{
                  padding: "1rem",
                  borderRadius: "10px",
                  background: "var(--me-porcelain)",
                  border: "1px solid var(--me-border)",
                  marginBottom: "1rem",
                }}
              >
                <strong style={{ display: "block", fontSize: "0.88rem", color: "var(--me-violet)", marginBottom: "0.25rem" }}>
                  AI-Assisted Suggestion
                </strong>
                <span className="me-body">{currentMoment.action}</span>
              </div>
              <span className="me-mono" style={{ fontSize: "0.74rem", color: "var(--me-blue)" }}>
                ✓ Finance team retains full approval and execution responsibility
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
