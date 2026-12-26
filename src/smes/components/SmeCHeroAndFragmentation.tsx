import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  BusinessControlStackDiagram,
  CONTROL_STACK_LAYERS,
  FragmentedStructureDiagram,
} from "../../components/sme-visuals/SmeDiagrams";

interface HeroProps {
  onDemo: () => void;
}

const FRAGMENTATION_INDEX = [
  "Outstanding customer receivables across credit-based B2B accounts",
  "Repetitive bank statement and ledger reconciliation",
  "GST exceptions requiring Books vs. GSTR-2B review",
  "Inventory-related working capital across plants and depots",
  "Fragmented approvals and customer/vendor communication",
];

export function SmeCHeroAndFragmentation({ onDemo }: HeroProps) {
  const [heroLayer, setHeroLayer] = useState("governance-control");
  const activeLayer =
    CONTROL_STACK_LAYERS.find((l) => l.id === heroLayer) || CONTROL_STACK_LAYERS[1];

  return (
    <>
      {/* SECTION 01: HERO — THE ARCHITECTURE OF BUSINESS */}
      <section className="smec-hero">
        <div className="smec-wrap">
          <div className="smec-hero-grid">
            <div>
              <FlowoneEyebrow badge="Indian SMEs" title="flowOne for Indian SMEs" />
              <h1 className="smec-display smec-hero-title">
                Get paid faster.
                <br />
                Stay GST compliant.
                <br />
                <span>Grow with control.</span>
              </h1>
              <p className="smec-lead">
                Connect receivables, cash flow, procurement, inventory, compliance and AI-assisted
                intelligence in one unified finance operations platform — alongside the systems your
                business already uses.
              </p>
              <div className="smec-cta-row">
                <button type="button" className="smec-btn-primary" onClick={onDemo}>
                  Talk to our team →
                </button>
                <a href="#smec-working-capital" className="smec-btn-secondary">
                  Explore solutions
                </a>
              </div>
            </div>

            <div>
              <BusinessControlStackDiagram selectedId={heroLayer} onSelect={setHeroLayer} />
              <div
                style={{
                  marginTop: "0.75rem",
                  padding: "0.9rem 1.1rem",
                  background: "#FAFAFC",
                  border: "1px solid #DCE3EC",
                  borderRadius: "6px",
                }}
              >
                <div
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: "0.74rem",
                    color: "#185FA5",
                    textTransform: "uppercase",
                  }}
                >
                  Layer {activeLayer.number} · {activeLayer.name}
                </div>
                <p style={{ margin: "0.25rem 0 0", fontSize: "0.94rem", color: "#1F2937" }}>
                  {activeLayer.summary} Select any layer above to inspect its role.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: THE COST OF FRAGMENTATION */}
      <section className="smec-section smec-section--porcelain">
        <div className="smec-wrap">
          <div className="smec-split">
            <div>
              <FlowoneEyebrow badge="Fragmentation" title="The Cost of Fragmentation" />
              <h2 className="smec-display smec-h2">
                A growing business needs more than disconnected financial processes.
              </h2>
              <p className="smec-lead">
                As customers, suppliers, invoices and transactions multiply, fragmented information
                can make it harder to maintain financial visibility and coordinate responsibilities.
              </p>
              <ol
                style={{
                  margin: 0,
                  paddingLeft: "1.2rem",
                  lineHeight: 1.85,
                  color: "#1F2937",
                  fontSize: "0.98rem",
                }}
              >
                {FRAGMENTATION_INDEX.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
            <FragmentedStructureDiagram />
          </div>
        </div>
      </section>
    </>
  );
}
