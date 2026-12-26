import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import {
  DepartmentalFlowExhibit,
  EnterpriseIntegrationExhibit,
  ExecutiveSignalExhibit,
  FinancialConsequenceMap,
  RolePerspectiveExhibit,
} from "../components/enterprise-visuals/EnterpriseExhibits";
import {
  IntelligenceStack3D,
  StackMaterialPreset,
} from "../components/enterprise-visuals/IntelligenceStack3D";
import {
  EnterpriseAtlasHeroDiagram,
  InteractiveEnterpriseAtlas,
  SignalPropagationAtlas,
} from "../components/enterprise-visuals/EnterpriseAtlasDiagrams";
import {
  BeforeAfterContextTransformation,
  GeometricTransformationSculpture,
} from "../components/enterprise-visuals/EnterpriseTransformationDiagrams";
import {
  DefaultDecisionTheatrePreview,
  EnterprisePrioritySelector,
} from "../components/enterprise-visuals/EnterpriseDecisionTheatre";
import {
  EnterpriseCloseAndGstLedgers,
  EnterpriseExecutiveBrief,
  EnterpriseGovernanceMatrix,
} from "../components/enterprise-visuals/EnterpriseBriefAndLedgers";
import {
  OperationalRelationshipsDiagram,
  PrecisionMonolithHero,
} from "../components/enterprise-visuals/PrecisionMonolithVisuals";

export default function EnterpriseVisualAssetLab() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [material, setMaterial] = useState<StackMaterialPreset>("optical");

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "flowOne Enterprise Visual Asset Lab (Dev Only)";

    let robots = document.querySelector('meta[name="robots"]');
    let created = false;
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
      created = true;
    }
    const prevContent = robots.getAttribute("content") || "";
    robots.setAttribute("content", "noindex, nofollow");

    return () => {
      document.title = prevTitle;
      if (created && robots && robots.parentNode) {
        robots.parentNode.removeChild(robots);
      } else if (robots) {
        robots.setAttribute("content", prevContent);
      }
    };
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#FFFFFF", color: "#101828", fontFamily: '"Lorin", sans-serif', paddingTop: 0 }}>
      <WebsiteHeader onDemo={() => setDemoOpen(true)} />

      <main style={{ maxWidth: "1320px", marginInline: "auto", padding: "2.5rem 1.5rem 4.5rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "2rem", borderBottom: "2px solid #101828", paddingBottom: "1.5rem" }}>
          <div>
            <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "0.75rem", color: "#185FA5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Design Lab · Dev Only
            </span>
            <h1 style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 0.95, margin: "0.5rem 0 0.4rem" }}>
              Enterprise Visual Asset Lab
            </h1>
            <p style={{ margin: 0, color: "#4B5563" }}>
              Corporate editorial exhibits, governance matrices, and executive briefs for `/for-enterprises/`.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
            <div style={{ display: "flex", gap: "4px" }} role="group" aria-label="3D Stack Material Presets">
              {(
                [
                  { id: "frosted", label: "A: Frosted Glass" },
                  { id: "porcelain", label: "B: Porcelain" },
                  { id: "optical", label: "C: Optical (Default)" },
                  { id: "cartographic", label: "D: Cartographic Atlas" },
                  { id: "modular", label: "E: Modular Transformation" },
                  { id: "precision-monolith", label: "F: Precision Monolith" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={material === m.id}
                  onClick={() => setMaterial(m.id)}
                  style={{
                    padding: "0.45rem 0.75rem",
                    border: "1px solid #101828",
                    background: material === m.id ? "#185FA5" : "#FFFFFF",
                    color: material === m.id ? "#FFFFFF" : "#101828",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={reducedMotion}
              onClick={() => setReducedMotion((m) => !m)}
              style={{ padding: "0.5rem 0.9rem", border: "1px solid #101828", background: reducedMotion ? "#EAF3FC" : "#FFFFFF", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer" }}
            >
              Reduced Motion: {reducedMotion ? "ON" : "OFF"}
            </button>
            <a
              href="/for-enterprises/?view=intelligence-fabric"
              style={{ padding: "0.5rem 0.9rem", border: "1px solid #101828", background: "#101828", color: "#FFFFFF", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none" }}
            >
              View Enterprise Variation B →
            </a>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
          <IntelligenceStack3D material={material} staticPreview />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "center", border: "1px solid #E2E8F0", padding: "1.5rem", background: "#FAFAFC" }}>
            <PrecisionMonolithHero />
            <OperationalRelationshipsDiagram />
          </div>
          <DefaultDecisionTheatrePreview />
          <EnterprisePrioritySelector />
          <GeometricTransformationSculpture assembled />
          <BeforeAfterContextTransformation />
          <EnterpriseAtlasHeroDiagram reducedMotion={reducedMotion} />
          <InteractiveEnterpriseAtlas />
          <SignalPropagationAtlas />
          <FinancialConsequenceMap />
          <RolePerspectiveExhibit />
          <ExecutiveSignalExhibit reducedMotion={reducedMotion} />
          <DepartmentalFlowExhibit />
          <EnterpriseGovernanceMatrix />
          <EnterpriseExecutiveBrief />
          <EnterpriseIntegrationExhibit />
          <EnterpriseCloseAndGstLedgers />
        </div>
      </main>

      <FinalFooter onDemo={() => setDemoOpen(true)} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
