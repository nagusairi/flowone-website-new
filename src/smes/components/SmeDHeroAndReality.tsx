import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { WorkingCapitalPathwayDiagram } from "../../components/sme-visuals/SmeDiagrams";

interface HeroProps {
  onDemo: () => void;
  activeChapter: string;
}

const CHAPTERS = [
  { id: "ch-capital", label: "Capital" },
  { id: "ch-inventory", label: "Inventory" },
  { id: "ch-revenue", label: "Revenue" },
  { id: "ch-collections", label: "Collections" },
  { id: "ch-reconciliation", label: "Reconciliation" },
  { id: "ch-intelligence", label: "Intelligence" },
];

const REALITY_CHALLENGES = [
  {
    id: "stock",
    title: "Capital tied up in stock",
    detail: "Slow-moving raw materials and depot imbalances lock up cash before sales convert.",
  },
  {
    id: "payments",
    title: "Customer payments requiring follow-up",
    detail: "Credit sales create receivables that need structured follow-up to turn into cash.",
  },
  {
    id: "suppliers",
    title: "Upcoming supplier commitments",
    detail: "Vendor bills and PO commitments mature even when customer receipts are delayed.",
  },
  {
    id: "gst",
    title: "GST discrepancies and reconciliation exceptions",
    detail: "Books vs. GSTR-2B gaps and unlinked bank entries obscure true liquidity.",
  },
  {
    id: "silos",
    title: "Information distributed across systems and teams",
    detail: "Sales, warehouse, and accounts often look at different spreadsheets for the same order.",
  },
];

export function SmeDHeroAndReality({ onDemo, activeChapter }: HeroProps) {
  const [selectedChallenge, setSelectedChallenge] = useState(REALITY_CHALLENGES[0].id);
  const currentChallenge =
    REALITY_CHALLENGES.find((c) => c.id === selectedChallenge) || REALITY_CHALLENGES[0];

  return (
    <>
      {/* SECTION 01: HERO */}
      <section className="smed-hero">
        <div className="smed-wrap">
          <div style={{ maxWidth: "780px" }}>
            <FlowoneEyebrow badge="Indian SMEs" title="flowOne for Indian SMEs" />
            <h1 className="smed-display smed-hero-title">
              Get paid faster.
              <br />
              Stay GST compliant.
              <br />
              <span>Grow with control.</span>
            </h1>
            <p className="smed-lead">
              Connect receivables, cash flow, procurement, inventory, compliance and AI-assisted
              intelligence in one unified finance operations platform — alongside the systems your
              business already uses.
            </p>
            <div className="smed-cta-row">
              <button type="button" className="smed-btn-primary" onClick={onDemo}>
                Talk to our team →
              </button>
              <a href="#ch-capital" className="smed-btn-secondary">
                Follow the journey
              </a>
            </div>
          </div>

          <WorkingCapitalPathwayDiagram />
        </div>
      </section>

      {/* CHAPTER NAVIGATION */}
      <nav className="smed-chapter-nav" aria-label="Working Capital Narrative Chapters">
        <div className="smed-wrap">
          <div className="smed-chapter-list">
            <span
              style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: "0.72rem",
                color: "#4B5563",
                marginRight: "0.35rem",
              }}
            >
              CHAPTERS:
            </span>
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className={`smed-chapter-link ${
                  activeChapter === ch.id ? "smed-chapter-link--active" : ""
                }`}
              >
                {ch.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* SECTION 02: THE SME REALITY */}
      <section className="smed-section smed-section--porcelain">
        <div className="smed-wrap">
          <div className="smed-split">
            <div className="smed-sticky">
              <FlowoneEyebrow badge="The Reality" title="Working Capital Pressure" />
              <h2 className="smed-display smed-h2">
                Your business is growing. Is your working capital keeping pace?
              </h2>
              <p className="smed-lead">
                As customers, suppliers, invoices and inventory increase, fragmented financial
                information can make it harder to understand where money is committed, what is
                outstanding and which financial exceptions need attention.
              </p>
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #DCE3EC",
                  borderRadius: "12px",
                  padding: "1.25rem",
                }}
              >
                <div className="sme-kicker">Selected Challenge</div>
                <div style={{ fontWeight: 700, fontSize: "1.05rem", margin: "0.25rem 0" }}>
                  {currentChallenge.title}
                </div>
                <p style={{ margin: 0, fontSize: "0.95rem", color: "#374151", lineHeight: 1.55 }}>
                  {currentChallenge.detail}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {REALITY_CHALLENGES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === selectedChallenge}
                  className={`smed-story-step ${
                    item.id === selectedChallenge ? "smed-story-step--active" : ""
                  }`}
                  onClick={() => setSelectedChallenge(item.id)}
                >
                  <div className="sme-kicker">0{idx + 1} · Challenge</div>
                  <div style={{ fontWeight: 700, fontSize: "1.04rem", marginTop: "0.25rem" }}>
                    {item.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
