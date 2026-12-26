import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { SmeWorkingCapitalCommandCentre } from "../../components/sme-visuals/SmeDashboards";

interface HeroProps {
  onDemo: () => void;
}

const CHALLENGES = [
  {
    id: "receivables",
    title: "Outstanding receivables and delayed collections",
    detail:
      "Credit-based B2B selling means overdue invoices and partial payments require structured follow-ups across accounts and sales teams.",
  },
  {
    id: "reconciliation",
    title: "Repetitive financial reconciliation",
    detail:
      "Matching bank statements arriving via email or WhatsApp against customer receipts and supplier payouts takes hours of manual cross-checking.",
  },
  {
    id: "gst",
    title: "GST exceptions requiring review",
    detail:
      "Differences between purchase registers and GSTR-2B put input tax credit at risk unless exceptions are caught early.",
  },
  {
    id: "inventory",
    title: "Capital tied up in inventory",
    detail:
      "Slow-moving raw materials and depot imbalances lock up working capital when stock visibility is separated from finance.",
  },
  {
    id: "communication",
    title: "Fragmented communication and approval workflows",
    detail:
      "Payment promises, supplier disputes, and bill sign-offs scattered across WhatsApp chats, emails, and spreadsheets slow down decisions.",
  },
];

export function SmeHeroAndReality({ onDemo }: HeroProps) {
  const [activeChallenge, setActiveChallenge] = useState(CHALLENGES[0].id);
  const current = CHALLENGES.find((c) => c.id === activeChallenge) || CHALLENGES[0];

  return (
    <>
      {/* SECTION 01: HERO */}
      <section className="sme-hero">
        <div className="sme-wrap">
          <div className="sme-hero-grid">
            <div>
              <FlowoneEyebrow badge="Indian SMEs" title="flowOne for Indian SMEs" />
              <h1 className="sme-display sme-hero-title">
                Get paid faster.
                <br />
                Stay GST compliant.
                <br />
                <span>Grow with control.</span>
              </h1>
              <p className="sme-lead">
                Connect receivables, cash flow, procurement, inventory, compliance and AI-assisted
                intelligence in one unified finance operations platform — alongside the systems your
                business already uses.
              </p>
              <div className="sme-cta-row">
                <button type="button" className="sme-btn-primary" onClick={onDemo}>
                  Talk to our team →
                </button>
                <a href="#sme-working-capital" className="sme-btn-secondary">
                  Explore solutions
                </a>
              </div>
            </div>

            <SmeWorkingCapitalCommandCentre />
          </div>
        </div>
      </section>

      {/* SECTION 02: THE SME REALITY */}
      <section className="sme-section sme-section--porcelain">
        <div className="sme-wrap">
          <div className="sme-split">
            <div>
              <FlowoneEyebrow badge="The Reality" title="Operational Complexity" />
              <h2 className="sme-display sme-h2">
                Your business has grown. Have your financial workflows kept up?
              </h2>
              <p className="sme-lead">
                More customers, suppliers, invoices, inventory and compliance responsibilities can
                make it harder to maintain visibility when processes are distributed across
                different systems and teams.
              </p>
            </div>

            <div
              style={{
                borderTop: "1px solid #DCE3EC",
              }}
            >
              {CHALLENGES.map((item, idx) => {
                const isSelected = item.id === activeChallenge;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveChallenge(item.id)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "1.1rem 1.25rem",
                      border: 0,
                      borderBottom: "1px solid #DCE3EC",
                      background: isSelected ? "#EAF3FC" : "transparent",
                      cursor: "pointer",
                      transition: "background-color 180ms ease",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        fontWeight: 700,
                        fontSize: "1.02rem",
                        color: isSelected ? "#185FA5" : "#101828",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: '"IBM Plex Mono", monospace',
                          fontSize: "0.78rem",
                          color: "#185FA5",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span>{item.title}</span>
                    </div>
                    {isSelected && (
                      <p
                        style={{
                          margin: "0.55rem 0 0 1.9rem",
                          fontSize: "0.94rem",
                          lineHeight: 1.55,
                          color: "#374151",
                        }}
                      >
                        {current.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
