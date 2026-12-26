import {
  EnterpriseExecutiveBrief,
  EnterpriseGovernanceMatrix,
} from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";
import { SignalPropagationAtlas } from "../../components/enterprise-visuals/EnterpriseAtlasDiagrams";
import { IntelligenceStack3D } from "../../components/enterprise-visuals/IntelligenceStack3D";

export function EntDVisibilityGovAndStack() {
  return (
    <>
      {/* TRANSFORMATION 03: FINANCIAL VISIBILITY */}
      <section className="entd-section">
        <div className="entd-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Transformation 03</span>
            <h2 className="entd-display entd-h2">From financial blind spots to clearer visibility.</h2>
          </div>
          <EnterpriseExecutiveBrief />
        </div>
      </section>

      {/* TRANSFORMATION 04: GOVERNANCE */}
      <section className="entd-section entd-section--porcelain">
        <div className="entd-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Transformation 04</span>
            <h2 className="entd-display entd-h2">From isolated actions to coordinated control.</h2>
          </div>
          <EnterpriseGovernanceMatrix />
        </div>
      </section>

      {/* TRANSFORMATION 05: AI-ASSISTED INTELLIGENCE */}
      <section className="entd-section">
        <div className="entd-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Transformation 05</span>
            <h2 className="entd-display entd-h2">From information overload to meaningful signals.</h2>
          </div>
          <SignalPropagationAtlas />
        </div>
      </section>

      {/* THE TRANSFORMATION STACK (MODULAR 3D STACK) */}
      <section style={{ paddingTop: "3.5rem", background: "#FAFAFC" }}>
        <div className="entd-wrap" style={{ marginBottom: "1rem" }}>
          <span className="ent-mono-label">The Transformation Stack</span>
          <h2 className="entd-display entd-h2">
            Transformation becomes meaningful when everything connects.
          </h2>
        </div>
        <IntelligenceStack3D material="modular" />
      </section>
    </>
  );
}
