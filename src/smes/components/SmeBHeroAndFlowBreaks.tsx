import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  BusinessCurrentHeroDiagram,
  FlowBreaksDiagram,
} from "../../components/sme-visuals/SmeDiagrams";

interface HeroProps {
  onDemo: () => void;
}

const FRICTION_POINTS = [
  "Customer payment delays when follow-ups lack invoice context",
  "Unresolved invoice exceptions between sales, dispatch, and accounts",
  "GST reconciliation discrepancies discovered too late in the month",
  "Supplier commitments and holds disconnected from cash planning",
  "Working capital tied up in slow-moving or unmonitored inventory",
];

export function SmeBHeroAndFlowBreaks({ onDemo }: HeroProps) {
  return (
    <>
      {/* SECTION 01: HERO — THE BUSINESS CURRENT */}
      <section className="smeb-hero">
        <div className="smeb-wrap">
          <div className="smeb-hero-center">
            <FlowoneEyebrow badge="Indian SMEs" title="flowOne for Indian SMEs" />
            <h1 className="smeb-display smeb-hero-title">
              Get paid faster.
              <br />
              Stay GST compliant.
              <br />
              <span>Grow with control.</span>
            </h1>
            <p className="smeb-lead">
              Connect receivables, cash flow, procurement, inventory, compliance and AI-assisted
              intelligence in one unified finance operations platform — alongside the systems your
              business already uses.
            </p>
            <div className="smeb-cta-row">
              <button type="button" className="smeb-btn-primary" onClick={onDemo}>
                Talk to our team →
              </button>
              <a href="#smeb-working-capital" className="smeb-btn-secondary">
                Explore solutions
              </a>
            </div>
          </div>

          <BusinessCurrentHeroDiagram />
        </div>
      </section>

      {/* SECTION 02: WHEN THE FLOW BREAKS */}
      <section className="smeb-section smeb-section--porcelain">
        <div className="smeb-wrap">
          <div className="smeb-split">
            <div>
              <FlowoneEyebrow badge="The Friction" title="When the Flow Breaks" />
              <h2 className="smeb-display smeb-h2">
                One disconnected step. Consequences across the business.
              </h2>
              <p className="smeb-lead">
                As customers, suppliers, invoices and operational activities increase, fragmented
                information can make it harder to maintain financial visibility and coordinate the
                next action.
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "1.2rem",
                  lineHeight: 1.8,
                  color: "#374151",
                  fontSize: "0.98rem",
                }}
              >
                {FRICTION_POINTS.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <FlowBreaksDiagram />
          </div>
        </div>
      </section>
    </>
  );
}
