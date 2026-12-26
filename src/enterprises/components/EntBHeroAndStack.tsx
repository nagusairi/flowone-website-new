import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { IntelligenceStack3D } from "../../components/enterprise-visuals/IntelligenceStack3D";
import { FinancialConsequenceMap } from "../../components/enterprise-visuals/EnterpriseExhibits";

interface HeroProps {
  onDemo: () => void;
}

export function EntBHeroAndStack({ onDemo }: HeroProps) {
  return (
    <>
      {/* HERO — MANAGE COMPLEXITY WITHOUT LOSING CONTROL */}
      <section className="entb-hero">
        <div className="entb-wrap">
          <div style={{ maxWidth: "820px" }}>
            <FlowoneEyebrow badge="Enterprise Fabric" title="The Enterprise Intelligence Fabric" />
            <h1 className="entb-display entb-hero-title">
              Manage complexity. <span>Without losing control.</span>
            </h1>
            <p className="entb-lead">
              Connect financial operations, governance and business intelligence across your
              enterprise — alongside the systems you already depend on.
            </p>
            <div className="entb-cta-row">
              <button type="button" className="entb-btn-primary" onClick={onDemo}>
                Discuss your enterprise requirements →
              </button>
              <a href="#intelligence-stack-3d" className="entb-btn-secondary">
                Explore the intelligence fabric
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SCROLL-DRIVEN 3D INTELLIGENCE STACK (ENHANCEMENT) */}
      <IntelligenceStack3D material="optical" />

      {/* ENTERPRISE CHALLENGE — COMPLEXITY IS INTERCONNECTED */}
      <section className="entb-section entb-section--porcelain">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Interconnected Complexity</span>
            <h2 className="entb-display entb-h2">
              Every operational decision has a financial consequence.
            </h2>
          </div>
          <FinancialConsequenceMap />
        </div>
      </section>
    </>
  );
}
