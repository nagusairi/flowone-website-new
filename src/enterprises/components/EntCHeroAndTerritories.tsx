import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  EnterpriseAtlasHeroDiagram,
  InteractiveEnterpriseAtlas,
} from "../../components/enterprise-visuals/EnterpriseAtlasDiagrams";
import { SilosToConnectedDiagram } from "../../components/sme-visuals/SmeDiagrams";

interface HeroProps {
  onDemo: () => void;
}

export function EntCHeroAndTerritories({ onDemo }: HeroProps) {
  const [connectedTerritories, setConnectedTerritories] = useState(true);

  return (
    <>
      {/* HERO — SEE THE WHOLE ENTERPRISE */}
      <section className="entc-hero">
        <div className="entc-wrap">
          <div style={{ maxWidth: "820px" }}>
            <FlowoneEyebrow badge="Enterprise Atlas" title="The Intelligence Atlas" />
            <h1 className="entc-display entc-hero-title">
              See the whole enterprise. <span>Not just its parts.</span>
            </h1>
            <p className="entc-lead">
              Connect financial intelligence, operational context and governance to understand what
              is happening across your business — and what it means.
            </p>
            <div className="entc-cta-row">
              <button type="button" className="entc-btn-primary" onClick={onDemo}>
                Discuss your enterprise requirements →
              </button>
              <a href="#entc-explore-atlas" className="entc-btn-secondary">
                Explore the enterprise atlas
              </a>
            </div>
          </div>

          <EnterpriseAtlasHeroDiagram />
        </div>
      </section>

      {/* FRAGMENTED INFORMATION TERRITORIES */}
      <section className="entc-section entc-section--porcelain">
        <div className="entc-wrap">
          <div className="entc-split">
            <div>
              <span className="ent-mono-label">Comparative Landscape</span>
              <h2 className="entc-display entc-h2">
                When information is fragmented, so is the bigger picture.
              </h2>
              <p className="entc-lead">
                Disconnected operational records, fragmented financial information, uncoordinated
                exceptions, and manual handoffs slow cross-functional visibility. flowOne works
                alongside your existing ERP to connect related territories.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }} role="tablist" aria-label="Territory Connection State">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!connectedTerritories}
                  onClick={() => setConnectedTerritories(false)}
                  style={{
                    padding: "0.5rem 0.95rem",
                    border: `1px solid ${!connectedTerritories ? "#185FA5" : "#DCE3EC"}`,
                    background: !connectedTerritories ? "#185FA5" : "#FFFFFF",
                    color: !connectedTerritories ? "#FFFFFF" : "#1F2937",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Isolated Territories
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={connectedTerritories}
                  onClick={() => setConnectedTerritories(true)}
                  style={{
                    padding: "0.5rem 0.95rem",
                    border: `1px solid ${connectedTerritories ? "#185FA5" : "#DCE3EC"}`,
                    background: connectedTerritories ? "#185FA5" : "#FFFFFF",
                    color: connectedTerritories ? "#FFFFFF" : "#1F2937",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Connected Pathways
                </button>
              </div>
            </div>

            <SilosToConnectedDiagram connected={connectedTerritories} />
          </div>
        </div>
      </section>

      {/* EXPLORE THE CONNECTED ENTERPRISE */}
      <section id="entc-explore-atlas" className="entc-section">
        <div className="entc-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Primary Interactive Atlas</span>
            <h2 className="entc-display entc-h2">Understand how every part of the business relates.</h2>
          </div>

          <InteractiveEnterpriseAtlas />
        </div>
      </section>
    </>
  );
}
