import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface CopilotScenario {
  id: string;
  question: string;
  tag: string;
  findingTitle: string;
  findingDetail: string;
  aiRecommendation: string;
  humanAction: string;
}

const SCENARIOS: CopilotScenario[] = [
  {
    id: "overdue",
    question: "Which outstanding invoices need attention?",
    tag: "RECEIVABLES",
    findingTitle: "3 customer invoices are approaching or past due (Illustrative)",
    findingDetail:
      "INV-2041 (₹1,85,000) is 4 days overdue; INV-2048 and INV-2052 are due within 48 hours. No recent payment receipt matched in statement intake.",
    aiRecommendation: "Draft a polite follow-up summary with invoice PDF and payment reference for customer review.",
    humanAction: "Finance team reviews and approves reminder dispatch via Email or WhatsApp Business.",
  },
  {
    id: "exceptions",
    question: "Which financial transactions require review?",
    tag: "RECONCILIATION",
    findingTitle: "2 items flagged for exception review (Illustrative)",
    findingDetail:
      "One supplier bill (#882) is recorded in books but missing from GSTR-2B; one incoming NEFT transfer from statement intake has a partial amount variance.",
    aiRecommendation: "Surface side-by-side books vs. GSTR-2B and statement line items with probable invoice match.",
    humanAction: "Accountant verifies the match and confirms ledger or ITC hold decision.",
  },
  {
    id: "cash",
    question: "What upcoming cash requirements should we examine?",
    tag: "CASH VISIBILITY",
    findingTitle: "Upcoming 14-day payables and tax obligations (Illustrative)",
    findingDetail:
      "Scheduled vendor settlements (₹4,10,000) and upcoming GST outflow coincide with two pending customer collections.",
    aiRecommendation: "Highlight timing gap and prioritise top two receivable follow-ups before payout run.",
    humanAction: "Founder or finance lead approves payment schedule and collection priority.",
  },
];

export function FinanceCopilotDemo() {
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  return (
    <section className="sm-section sm-bg-porcelain" id="ai-copilot" aria-labelledby="copilot-heading">
      <div className="sm-container">
        <div className="sm-section-head">
          <div className="sm-section-head-main">
            <FlowoneEyebrow badge="AI COPILOT" title="AI FOR LEAN TEAMS" />
            <h2 id="copilot-heading" className="sm-h2">
              Intelligence that supports your next decision.
            </h2>
          </div>
          <div className="sm-section-head-side">
            <p className="sm-body">
              Explore illustrative Finance Copilot questions below. AI surfaces context and recommendations; your team
              retains approval over every financial action.
            </p>
          </div>
        </div>

        <div className="sm-copilot-shell">
          <div className="sm-copilot-prompts" role="group" aria-label="Illustrative Finance Copilot questions">
            {SCENARIOS.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="sm-copilot-q"
                  aria-pressed={active}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span>{item.question}</span>
                  <span className="sm-mono" style={{ fontSize: "0.75rem", color: "var(--sm-violet)" }}>
                    {active ? "ACTIVE" : "VIEW →"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="sm-copilot-response" aria-live="polite">
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <span className="sm-status-pill is-violet">{current.tag} · COPILOT BRIEF</span>
                <span className="sm-mono" style={{ fontSize: "0.7rem", color: "var(--sm-muted)" }}>
                  Illustrative scenario
                </span>
              </div>
              <h3 className="sm-h3">{current.findingTitle}</h3>
              <p className="sm-body">{current.findingDetail}</p>
            </div>

            <div className="sm-copilot-split">
              <div className="sm-copilot-box">
                <span className="sm-status-pill is-violet" style={{ marginBottom: "0.5rem" }}>
                  AI-Assisted Recommendation
                </span>
                <p className="sm-body" style={{ color: "var(--sm-graphite)" }}>
                  {current.aiRecommendation}
                </p>
              </div>
              <div className="sm-copilot-box is-human">
                <span className="sm-status-pill is-blue" style={{ marginBottom: "0.5rem" }}>
                  Human-Approved Action
                </span>
                <p className="sm-body" style={{ color: "var(--sm-graphite)" }}>
                  {current.humanAction}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
