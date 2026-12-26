import { useState } from "react";
import {
  ConnectedBusinessLandscapeDiagram,
  FragmentedStructureDiagram,
  SilosToConnectedDiagram,
} from "../../components/sme-visuals/SmeDiagrams";

interface HeroProps {
  onDemo: () => void;
}

export function SmeFHeroAndSilos({ onDemo }: HeroProps) {
  const [unified, setUnified] = useState(true);

  return (
    <>
      {/* HERO — YOUR BUSINESS SHOULD OPERATE AS ONE */}
      <section className="smef-hero">
        <div className="smef-wrap">
          <div className="smef-hero-grid">
            <div>
              <h1 className="smef-display smef-hero-title">
                Get paid faster.
                <br />
                Stay GST compliant.
                <br />
                <span>Grow with control.</span>
              </h1>
              <p className="smef-lead">
                Connect receivables, cash flow, procurement, inventory, compliance and AI-assisted
                intelligence in one unified finance operations platform — alongside the systems your
                business already uses.
              </p>
              <div className="smef-cta-row">
                <button type="button" className="smef-btn-primary" onClick={onDemo}>
                  Talk to our team →
                </button>
                <a href="#smef-connected-ops" className="smef-btn-secondary">
                  Explore connected operations
                </a>
              </div>
            </div>

            <ConnectedBusinessLandscapeDiagram />
          </div>
        </div>
      </section>

      {/* THE REALITY OF RUNNING A GROWING BUSINESS */}
      <section className="smef-section smef-section--porcelain">
        <div className="smef-wrap">
          <div className="smef-split">
            <div>
              <h2 className="smef-display smef-h2">
                Your business is connected.
                <br />
                Your systems should be too.
              </h2>
              <p className="smef-lead" style={{ marginBottom: 0 }}>
                Sales, collections, cash, inventory, purchases and compliance are part of the same
                business. But when information lives across accounting systems, spreadsheets, emails
                and conversations, gaining a complete picture becomes difficult.
              </p>
            </div>
            <FragmentedStructureDiagram />
          </div>
        </div>
      </section>

      {/* FROM FRAGMENTED TO CONNECTED */}
      <section id="smef-connected-ops" className="smef-section">
        <div className="smef-wrap">
          <div className="smef-split">
            <div>
              <h2 className="smef-display smef-h2">One connected view. Better business decisions.</h2>
              <p className="smef-lead">
                Switch between isolated operational islands and a unified operating landscape to
                see how transactions, documents, and compliance signals align.
              </p>
              <div className="smef-pill-bar" role="tablist" aria-label="Silos Transformation State">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!unified}
                  className={`smef-pill ${!unified ? "smef-pill--active" : ""}`}
                  onClick={() => setUnified(false)}
                >
                  Isolated Islands
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={unified}
                  className={`smef-pill ${unified ? "smef-pill--active" : ""}`}
                  onClick={() => setUnified(true)}
                >
                  Unified Operating Landscape
                </button>
              </div>
            </div>

            <SilosToConnectedDiagram connected={unified} />
          </div>
        </div>
      </section>
    </>
  );
}
