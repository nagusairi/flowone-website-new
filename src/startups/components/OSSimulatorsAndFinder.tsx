import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface OSSimulatorsProps {
  selectedInterests: string[];
  onChangeInterests: (next: string[]) => void;
  onDiscussRecommendations: () => void;
}

const GROWTH_STAGES = [
  {
    id: "launch",
    title: "Launch",
    priorities: "Clean invoicing, GST exception visibility, expense capture, and document extraction.",
    capabilities: ["Invoicing and receivables", "Expense Management", "GST workflows", "Document Intelligence"],
    dashboardSummary: "Core Ledger + GST 2B Check + Document Review Queue",
    topics: ["Starting with receivables & expense tracking", "Connecting with existing Tally/Zoho books"],
  },
  {
    id: "grow",
    title: "Grow",
    priorities: "Managing customer credit, collections follow-ups, supplier payables, and statement reconciliation.",
    capabilities: [
      "Credit Management",
      "Collections",
      "Procurement and Accounts Payable",
      "Bank Reconciliation",
      "Inventory Intelligence where relevant",
    ],
    dashboardSummary: "AR Collections + AP Approvals + Email/WhatsApp Statement Recon",
    topics: ["Automating customer payment reminders", "Handling Email/WhatsApp bank statement intake"],
  },
  {
    id: "scale",
    title: "Scale",
    priorities: "Structured financial close, policy approvals, cash forecasting, and AI Copilot oversight.",
    capabilities: [
      "Financial Close and Controls",
      "Workflow Automation and Approvals",
      "Forecasting and Predictive Insights",
      "AI Copilot and Agents",
    ],
    dashboardSummary: "Multi-Step Approvals + Cash Forecasting + Copilot Exception Briefs",
    topics: ["Approval governance across finance & ops", "Rollout scope across teams and locations"],
  },
] as const;

const COPILOT_QUESTIONS = [
  {
    id: "invoices",
    q: "Which outstanding invoices need attention?",
    info: "INV-10482 (₹5,90,000) is 4 days past due; INV-10479 (₹4,80,000) is due in 3 days (Illustrative).",
    analysis: "Predefined simulation analysis: Prioritises overdue receivables by amount and elapsed days.",
    action: "Suggested human review action: Review balance and approve WhatsApp Business / Email reminder.",
  },
  {
    id: "recon",
    q: "Which transactions require reconciliation review?",
    info: "One Email/WhatsApp bank statement entry has a partial match variance against INV-10479 (Illustrative).",
    analysis: "Predefined simulation analysis: Surfaces candidate invoice matches side-by-side.",
    action: "Suggested human review action: Accountant confirms match before ledger posting.",
  },
  {
    id: "cash",
    q: "What upcoming cash requirements should we examine?",
    info: "Upcoming payables of ₹6,85,000 fall due within 14 days against ₹14,20,000 expected receipts (Illustrative).",
    analysis: "Predefined simulation analysis: Compares scheduled outflows against pending customer collections.",
    action: "Suggested human review action: Finance lead confirms collection priority before payout schedule.",
  },
  {
    id: "gst",
    q: "Which GST records contain exceptions?",
    info: "Supplier Bill #882 (₹48,500) is recorded in Books but missing in GSTR-2B (Illustrative).",
    analysis: "Predefined simulation analysis: Flags missing supplier filing for input tax credit hold review.",
    action: "Suggested human review action: Tax reviewer follows up with supplier or defers ITC claim.",
  },
] as const;

const BUSINESS_TYPES = [
  "B2B products or services",
  "Trading and distribution",
  "Manufacturing",
  "Other growing business",
] as const;

const RESPONSIBILITIES = [
  "Customer payments",
  "Cash visibility",
  "GST reconciliation",
  "Supplier management",
  "Expenses",
  "Inventory",
  "Financial reporting",
  "Manual document processing",
] as const;

const CURRENT_SYSTEMS = [
  "Tally",
  "Zoho",
  "SAP",
  "Spreadsheets",
  "Other accounting or ERP systems",
  "Not yet decided",
] as const;

function computeRecommendations(
  businessType: string,
  responsibilities: string[],
  system: string
): Array<{ area: string; reason: string; href: string }> {
  const recs: Array<{ area: string; reason: string; href: string }> = [];

  if (responsibilities.includes("Customer payments") || businessType === "B2B products or services") {
    recs.push({
      area: "Customer-to-Cash & Collections",
      reason: "Track open invoices, due dates, and WhatsApp Business / Email payment follow-ups.",
      href: "#os-workflow",
    });
  }
  if (responsibilities.includes("Cash visibility") || responsibilities.includes("Financial reporting")) {
    recs.push({
      area: "Cash Visibility & Statement Reconciliation",
      reason: "Combine expected receipts, upcoming payables, and Email/WhatsApp bank statement intake.",
      href: "#os-hero",
    });
  }
  if (responsibilities.includes("GST reconciliation")) {
    recs.push({
      area: "GST & Compliance Workflows",
      reason: "Review Books vs. GSTR-2B exceptions and input tax credit readiness before filing.",
      href: "#os-explorer",
    });
  }
  if (responsibilities.includes("Supplier management") || responsibilities.includes("Expenses")) {
    recs.push({
      area: "Procure-to-Pay & Expenses",
      reason: "Organise vendor bills, purchase orders, and human-approved spend reviews.",
      href: "#os-explorer",
    });
  }
  if (responsibilities.includes("Inventory") || businessType === "Manufacturing" || businessType === "Trading and distribution") {
    recs.push({
      area: "Inventory Intelligence & Operations",
      reason: "Align supplier workflows, stock visibility, and connected financial records.",
      href: "#os-growth-sim",
    });
  }
  if (responsibilities.includes("Manual document processing")) {
    recs.push({
      area: "Document Intelligence",
      reason: "Extract invoice and statement fields for faster human review.",
      href: "#os-explorer",
    });
  }

  if (recs.length === 0) {
    recs.push({
      area: "Financial Foundations Core",
      reason: `Start with receivables, expense organisation, and cash visibility alongside ${system}.`,
      href: "#os-explorer",
    });
  }

  return recs;
}

export function OSSimulatorsAndFinder({
  selectedInterests,
  onChangeInterests,
  onDiscussRecommendations,
}: OSSimulatorsProps) {
  const [growthStageId, setGrowthStageId] = useState<"launch" | "grow" | "scale">("launch");
  const [copilotId, setCopilotId] = useState<string>(COPILOT_QUESTIONS[0].id);

  // Solution Finder local state
  const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
  const [currentSystem, setCurrentSystem] = useState<string>(CURRENT_SYSTEMS[0]);

  const activeGrowth = GROWTH_STAGES.find((g) => g.id === growthStageId) ?? GROWTH_STAGES[0];
  const activeCopilot = COPILOT_QUESTIONS.find((c) => c.id === copilotId) ?? COPILOT_QUESTIONS[0];

  const toggleResponsibility = (item: string) => {
    if (selectedInterests.includes(item)) {
      onChangeInterests(selectedInterests.filter((x) => x !== item));
    } else {
      onChangeInterests([...selectedInterests, item]);
    }
  };

  const resetFinder = () => {
    setBusinessType(BUSINESS_TYPES[0]);
    setCurrentSystem(CURRENT_SYSTEMS[0]);
    onChangeInterests(["Customer payments", "Cash visibility"]);
  };

  const recommendations = computeRecommendations(businessType, selectedInterests, currentSystem);

  return (
    <>
      {/* SECTION FIVE — THE STARTUP GROWTH SIMULATOR */}
      <section className="os-section os-bg-white" id="os-growth-sim" aria-labelledby="os-sim-heading">
        <div className="os-container">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="SIMULATOR" title="STARTUP GROWTH SIMULATOR" />
            <h2 id="os-sim-heading" className="os-h2">
              Start where you are. Grow where you&apos;re going.
            </h2>
            <p className="os-lead">
              Switch between illustrative business stages to see how priorities, workspace composition, and discussion
              topics evolve. These are illustrative adoption journeys, not fixed subscription plans.
            </p>
          </div>

          <div className="os-stage-tabs" role="tablist" aria-label="Startup growth simulator stages" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.75rem", marginBottom: "1.25rem" }}>
            {GROWTH_STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={growthStageId === st.id}
                onClick={() => setGrowthStageId(st.id)}
                className={`os-list-btn ${growthStageId === st.id ? "is-active" : ""}`}
              >
                <div>
                  <strong className="os-h2" style={{ fontSize: "1.85rem", display: "block", margin: 0 }}>
                    {st.title}
                  </strong>
                  <span className="os-mono" style={{ fontSize: "0.7rem", color: "var(--os-blue)" }}>
                    {st.capabilities.length} capabilities
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="os-card" role="tabpanel" aria-live="polite">
            <div className="os-grid-12">
              <div className="os-col-6">
                <span className="os-pill is-blue" style={{ marginBottom: "0.75rem" }}>
                  {activeGrowth.title.toUpperCase()} · ILLUSTRATIVE JOURNEY
                </span>
                <h3 className="os-h3">Financial priorities</h3>
                <p className="os-body" style={{ color: "var(--os-graphite)", marginBottom: "1rem" }}>
                  {activeGrowth.priorities}
                </p>
                <div className="os-ws-table">
                  {activeGrowth.capabilities.map((cap) => (
                    <div key={cap} className="os-ws-row">
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="os-col-6">
                <div style={{ background: "var(--os-porcelain)", border: "1px solid var(--os-border)", borderRadius: "10px", padding: "1.15rem", marginBottom: "1rem" }}>
                  <span className="os-mono" style={{ fontSize: "0.7rem", color: "var(--os-blue)", display: "block", marginBottom: "0.35rem" }}>
                    ILLUSTRATIVE WORKSPACE COMPOSITION
                  </span>
                  <strong>{activeGrowth.dashboardSummary}</strong>
                </div>
                <div style={{ background: "var(--os-ice)", border: "1px solid rgba(24,95,165,0.2)", borderRadius: "10px", padding: "1.15rem" }}>
                  <span className="os-mono" style={{ fontSize: "0.7rem", color: "var(--os-blue)", display: "block", marginBottom: "0.45rem" }}>
                    SUGGESTED DISCUSSION TOPICS FOR OUR TEAM
                  </span>
                  {activeGrowth.topics.map((t) => (
                    <p key={t} className="os-body" style={{ color: "var(--os-ink)", marginBottom: "0.3rem" }}>
                      • {t}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION SIX — THE INTELLIGENCE WORKSPACE */}
      <section className="os-section os-bg-porcelain" id="os-copilot" aria-labelledby="os-copilot-heading">
        <div className="os-container">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="COPILOT" title="THE INTELLIGENCE WORKSPACE" />
            <h2 id="os-copilot-heading" className="os-h2">
              Ask better questions. Make more informed decisions.
            </h2>
            <p className="os-lead">
              Explore predefined scenarios in this interactive simulation of flowOne Finance Copilot. No live AI
              service is connected and no financial actions are executed.
            </p>
          </div>

          <div className="os-grid-12">
            <div className="os-col-5" style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {COPILOT_QUESTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={copilotId === item.id}
                  onClick={() => setCopilotId(item.id)}
                  className={`os-list-btn ${copilotId === item.id ? "is-active" : ""}`}
                >
                  <strong>{item.q}</strong>
                </button>
              ))}
            </div>

            <div className="os-col-7">
              <div className="os-card" aria-live="polite">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <span className="os-pill is-violet">Interactive Simulation · Predefined Scenario</span>
                  <span className="os-mono" style={{ fontSize: "0.7rem", color: "var(--os-muted)" }}>
                    Illustrative figures
                  </span>
                </div>
                <h3 className="os-h3">{activeCopilot.q}</h3>
                <p className="os-body" style={{ color: "var(--os-graphite)", marginBottom: "1rem" }}>
                  {activeCopilot.info}
                </p>
                <div className="os-ws-table">
                  <div className="os-ws-row">
                    <span style={{ color: "var(--os-violet)", fontWeight: 700 }}>AI-Assisted Analysis</span>
                    <span style={{ textAlign: "right" }}>{activeCopilot.analysis}</span>
                  </div>
                  <div className="os-ws-row" style={{ background: "var(--os-ice)" }}>
                    <span style={{ color: "var(--os-blue)", fontWeight: 700 }}>Human Review Action</span>
                    <span style={{ textAlign: "right" }}>{activeCopilot.action}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION SEVEN — THE PERSONALIZED SOLUTION FINDER */}
      <section className="os-section os-bg-white" id="os-finder" aria-labelledby="os-finder-heading">
        <div className="os-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
            <div style={{ maxWidth: "740px" }}>
              <FlowoneEyebrow badge="DISCOVERY" title="PERSONALIZED SOLUTION FINDER" />
              <h2 id="os-finder-heading" className="os-h2">
                Find your starting point.
              </h2>
              <p className="os-lead">
                Answer three quick questions locally in your browser to see relevant flowOne capability areas. Nothing is
                submitted unless you choose to start a conversation.
              </p>
            </div>
            <button type="button" className="os-btn-secondary" onClick={resetFinder}>
              Reset selections
            </button>
          </div>

          <div className="os-grid-12">
            <div className="os-col-7" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div className="os-card">
                <h3 className="os-h3">1. What type of business are you building?</h3>
                <div className="os-chip-grid" role="group" aria-label="Business type">
                  {BUSINESS_TYPES.map((bt) => (
                    <button
                      key={bt}
                      type="button"
                      aria-pressed={businessType === bt}
                      onClick={() => setBusinessType(bt)}
                      className={`os-chip-btn ${businessType === bt ? "is-active" : ""}`}
                    >
                      {bt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="os-card">
                <h3 className="os-h3">2. Which financial responsibilities are becoming more demanding?</h3>
                <div className="os-chip-grid" role="group" aria-label="Financial responsibilities">
                  {RESPONSIBILITIES.map((resp) => {
                    const active = selectedInterests.includes(resp);
                    return (
                      <button
                        key={resp}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleResponsibility(resp)}
                        className={`os-chip-btn ${active ? "is-active" : ""}`}
                      >
                        {resp}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="os-card">
                <h3 className="os-h3">3. Which systems are currently part of your setup?</h3>
                <div className="os-chip-grid" role="group" aria-label="Current accounting or ERP system">
                  {CURRENT_SYSTEMS.map((sys) => (
                    <button
                      key={sys}
                      type="button"
                      aria-pressed={currentSystem === sys}
                      onClick={() => setCurrentSystem(sys)}
                      className={`os-chip-btn ${currentSystem === sys ? "is-active" : ""}`}
                    >
                      {sys}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="os-col-5">
              <div className="os-card" style={{ background: "var(--os-porcelain)" }} aria-live="polite">
                <span className="os-pill is-blue" style={{ marginBottom: "0.75rem" }}>
                  SUGGESTED AREAS TO EXPLORE
                </span>
                <h3 className="os-h3">
                  For {businessType} ({currentSystem})
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBlock: "1rem" }}>
                  {recommendations.map((rec) => (
                    <div
                      key={rec.area}
                      style={{
                        background: "var(--os-white)",
                        border: "1px solid var(--os-border)",
                        borderRadius: "8px",
                        padding: "0.85rem 1rem",
                      }}
                    >
                      <strong style={{ display: "block", fontSize: "0.94rem", color: "var(--os-ink)" }}>
                        {rec.area}
                      </strong>
                      <p className="os-body" style={{ fontSize: "0.84rem", margin: "0.25rem 0 0.4rem" }}>
                        {rec.reason}
                      </p>
                      <a href={rec.href} className="os-mono" style={{ fontSize: "0.74rem", color: "var(--os-blue)", fontWeight: 600 }}>
                        Learn more →
                      </a>
                    </div>
                  ))}
                </div>

                <button type="button" className="os-btn-primary" style={{ width: "100%" }} onClick={onDiscussRecommendations}>
                  <span>Discuss recommendations with our team →</span>
                </button>
                <p className="os-body" style={{ fontSize: "0.76rem", marginTop: "0.75rem" }}>
                  Rules-based local suggestion only—not a commercial quote, implementation plan, or financial advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
