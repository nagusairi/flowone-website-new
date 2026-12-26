import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  BeforeAfterContextTransformation,
  GeometricTransformationSculpture,
} from "../../components/enterprise-visuals/EnterpriseTransformationDiagrams";
import { FragmentedStructureDiagram } from "../../components/sme-visuals/SmeDiagrams";

interface HeroProps {
  onDemo: () => void;
}

const OPS_STEPS = [
  { name: "Procurement & Vendor Management", state: "PO-4410 · Vendor Terms Linked" },
  { name: "Inventory & Warehouse", state: "Plant II & Depots Visible" },
  { name: "Workflow Automation & Dynamic Forms", state: "Configurable Approval Routing" },
  { name: "Task Management", state: "Owner & Due Context Assigned" },
];

export function EntDHeroAndTransformations({ onDemo }: HeroProps) {
  const [heroAligned, setHeroAligned] = useState(true);
  const [opsMode, setOpsMode] = useState<"manual" | "connected">("connected");

  return (
    <>
      {/* HERO — TRANSFORM COMPLEXITY INTO CLARITY */}
      <section className="entd-hero">
        <div className="entd-wrap">
          <div className="entd-hero-grid">
            <div>
              <FlowoneEyebrow badge="Enterprise Transformation" title="The Enterprise Transformation" />
              <h1 className="entd-display entd-hero-title">
                Transform complexity into <span>clarity.</span>
              </h1>
              <p className="entd-lead">
                Connect financial operations, business workflows and intelligence to give your
                enterprise greater visibility and control.
              </p>
              <div className="entd-cta-row">
                <button type="button" className="entd-btn-primary" onClick={onDemo}>
                  Discuss your enterprise requirements →
                </button>
                <a href="#entd-transformation-01" className="entd-btn-secondary">
                  Explore the transformation
                </a>
              </div>
            </div>

            <div>
              <GeometricTransformationSculpture assembled={heroAligned} />
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }} role="group" aria-label="Sculpture Alignment">
                <button
                  type="button"
                  aria-pressed={!heroAligned}
                  onClick={() => setHeroAligned(false)}
                  style={{
                    padding: "0.4rem 0.85rem",
                    border: `1px solid ${!heroAligned ? "#101828" : "#DCE3EC"}`,
                    background: !heroAligned ? "#101828" : "#FFFFFF",
                    color: !heroAligned ? "#FFFFFF" : "#1F2937",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Separated State
                </button>
                <button
                  type="button"
                  aria-pressed={heroAligned}
                  onClick={() => setHeroAligned(true)}
                  style={{
                    padding: "0.4rem 0.85rem",
                    border: `1px solid ${heroAligned ? "#185FA5" : "#DCE3EC"}`,
                    background: heroAligned ? "#185FA5" : "#FFFFFF",
                    color: heroAligned ? "#FFFFFF" : "#1F2937",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Coordinated Structure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE COST OF DISCONNECTED CONTEXT */}
      <section className="entd-section entd-section--porcelain">
        <div className="entd-wrap">
          <div className="entd-split">
            <div>
              <span className="ent-mono-label">Disconnected Context</span>
              <h2 className="entd-display entd-h2">
                Complexity grows when information stops moving.
              </h2>
              <p className="entd-lead" style={{ marginBottom: 0 }}>
                Customer credit, sales commitments, inventory availability, purchase obligations,
                outstanding invoices, bank statements, and GST exceptions lose clarity when separated
                across disconnected workflows.
              </p>
            </div>
            <FragmentedStructureDiagram />
          </div>
        </div>
      </section>

      {/* TRANSFORMATION 01: CONNECTED CONTEXT */}
      <section id="entd-transformation-01" className="entd-section">
        <div className="entd-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Transformation 01</span>
            <h2 className="entd-display entd-h2">From disconnected records to connected context.</h2>
          </div>
          <BeforeAfterContextTransformation />
        </div>
      </section>

      {/* TRANSFORMATION 02: OPERATIONAL COORDINATION */}
      <section className="entd-section entd-section--ice">
        <div className="entd-wrap">
          <div style={{ maxWidth: "740px" }}>
            <span className="ent-mono-label">Transformation 02</span>
            <h2 className="entd-display entd-h2">
              From manual coordination to connected workflows.
            </h2>
          </div>

          <div style={{ display: "flex", gap: "0.5rem", margin: "1.25rem 0" }} role="tablist" aria-label="Operational Coordination Mode">
            <button
              type="button"
              role="tab"
              aria-selected={opsMode === "manual"}
              onClick={() => setOpsMode("manual")}
              style={{
                padding: "0.5rem 0.95rem",
                border: `1px solid ${opsMode === "manual" ? "#101828" : "#DCE3EC"}`,
                background: opsMode === "manual" ? "#101828" : "#FFFFFF",
                color: opsMode === "manual" ? "#FFFFFF" : "#1F2937",
                fontSize: "0.86rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Manual Coordination
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={opsMode === "connected"}
              onClick={() => setOpsMode("connected")}
              style={{
                padding: "0.5rem 0.95rem",
                border: `1px solid ${opsMode === "connected" ? "#185FA5" : "#DCE3EC"}`,
                background: opsMode === "connected" ? "#185FA5" : "#FFFFFF",
                color: opsMode === "connected" ? "#FFFFFF" : "#1F2937",
                fontSize: "0.86rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Connected Workflows
            </button>
          </div>

          <div className="ent-exhibit">
            <div className="ent-table-wrap">
              <table className="ent-table">
                <thead>
                  <tr>
                    <th>Operational Capability</th>
                    <th>{opsMode === "connected" ? "Connected State" : "Manual State"}</th>
                  </tr>
                </thead>
                <tbody>
                  {OPS_STEPS.map((st) => (
                    <tr key={st.name}>
                      <td style={{ fontWeight: 700 }}>{st.name}</td>
                      <td>
                        <span className={`ent-tag ${opsMode === "manual" ? "ent-tag--amber" : ""}`}>
                          {opsMode === "connected" ? st.state : "Email / Spreadsheet Follow-Up"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
