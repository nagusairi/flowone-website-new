import {
  DepartmentalFlowExhibit,
  ExecutiveSignalExhibit,
} from "../../components/enterprise-visuals/EnterpriseExhibits";

interface HeroProps {
  onDemo: () => void;
}

const INDEX_CHAPTERS = [
  { href: "#governance", label: "Governance" },
  { href: "#financial-operations", label: "Financial Operations" },
  { href: "#enterprise-intelligence", label: "Enterprise Intelligence" },
  { href: "#integration", label: "Integration" },
  { href: "#implementation", label: "Implementation" },
];

const CHALLENGES = [
  "Fragmented financial information across business units and ledgers",
  "Disconnected operational workflows between procurement, stock, and finance",
  "Manual exception management across receivables and GST registers",
  "Complex multi-level approval and coordination requirements",
  "Difficulty establishing consistent group-level financial visibility",
];

export function EntHeroAndChallenge({ onDemo }: HeroProps) {
  return (
    <>
      {/* HERO — EXECUTIVE OPENING STATEMENT */}
      <section className="enta-cover">
        <div className="enta-wrap">
          <span className="enta-kicker">Executive Strategy Briefing · flowOne for Enterprises</span>
          <h1 className="enta-display enta-hero-title">
            Complexity is inevitable. <span>Fragmentation isn&apos;t.</span>
          </h1>

          <div className="enta-cover-cols">
            <div>
              <p className="enta-lead">
                Connect financial intelligence, operational workflows and governance through an
                AI-powered unified finance operations platform designed to work alongside your
                existing business systems.
              </p>
              <div className="enta-cta-row">
                <button type="button" className="enta-btn-primary" onClick={onDemo}>
                  Discuss your enterprise requirements →
                </button>
                <a href="#financial-operations" className="enta-btn-secondary">
                  Explore the enterprise platform
                </a>
              </div>
            </div>

            <div className="enta-marginal">
              <strong>Editorial Scope:</strong> This briefing outlines how flowOne extends
              existing ERP and accounting environments across revenue, expenditure, governance, and
              AI-assisted review without requiring wholesale system replacement.
            </div>
          </div>

          <ExecutiveSignalExhibit />

          <nav className="enta-index-bar" aria-label="Enterprise Briefing Contents">
            {INDEX_CHAPTERS.map((ch) => (
              <a key={ch.href} href={ch.href} className="enta-index-link">
                {ch.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* CHAPTER — THE ENTERPRISE CHALLENGE */}
      <section className="enta-chapter enta-chapter--porcelain">
        <div className="enta-wrap">
          <div className="enta-double-page">
            <div>
              <span className="enta-kicker">The Enterprise Challenge</span>
              <h2 className="enta-display enta-h2">
                Complex operations demand connected intelligence.
              </h2>
              <p className="enta-lead">
                Established ERP platforms record core accounting entries reliably, yet day-to-day
                exceptions, cross-department approvals, and customer or supplier follow-ups often
                still live outside the ledger.
              </p>
              <ul style={{ margin: 0, paddingLeft: "1.2rem", lineHeight: 1.85, color: "#1F2937" }}>
                {CHALLENGES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <DepartmentalFlowExhibit />
          </div>
        </div>
      </section>
    </>
  );
}
