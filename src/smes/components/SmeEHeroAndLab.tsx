import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  CashConversionCycleSimulator,
  DsoSensitivitySimulator,
  SmeFinancialCommandCentre5Tab,
} from "../../components/sme-visuals/SmeDashboards";

interface HeroProps {
  onDemo: () => void;
}

export function SmeEHeroAndLab({ onDemo }: HeroProps) {
  const [envMode, setEnvMode] = useState<"disconnected" | "connected">("connected");

  return (
    <>
      {/* SECTION 01: SME FINANCIAL COMMAND CENTRE */}
      <section className="smee-hero">
        <div className="smee-wrap">
          <div style={{ maxWidth: "780px" }}>
            <FlowoneEyebrow badge="Indian SMEs" title="flowOne for Indian SMEs" />
            <h1 className="smee-display smee-hero-title">
              Get paid faster.
              <br />
              Stay GST compliant.
              <br />
              <span>Grow with control.</span>
            </h1>
            <p className="smee-lead">
              Connect receivables, cash flow, procurement, inventory, compliance and AI-assisted
              intelligence in one unified finance operations platform — alongside the systems your
              business already uses.
            </p>
            <div className="smee-cta-row">
              <button type="button" className="smee-btn-primary" onClick={onDemo}>
                Talk to our team →
              </button>
              <a href="#smee-scenario-lab" className="smee-btn-secondary">
                Explore the experience
              </a>
            </div>
          </div>

          <SmeFinancialCommandCentre5Tab />
        </div>
      </section>

      {/* SECTION 02: DISCONNECTED VERSUS CONNECTED */}
      <section className="smee-section smee-section--porcelain">
        <div className="smee-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Comparison" title="Disconnected vs. Connected" />
            <h2 className="smee-display smee-h2">
              Your business is connected. Your financial workflows should be too.
            </h2>
          </div>

          <div className="smee-pill-bar" role="tablist" aria-label="Operating Environment Comparison">
            <button
              type="button"
              role="tab"
              aria-selected={envMode === "disconnected"}
              className={`smee-pill ${envMode === "disconnected" ? "smee-pill--active" : ""}`}
              onClick={() => setEnvMode("disconnected")}
            >
              Disconnected Environment
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={envMode === "connected"}
              className={`smee-pill ${envMode === "connected" ? "smee-pill--active" : ""}`}
              onClick={() => setEnvMode("connected")}
            >
              Connected Environment
            </button>
          </div>

          <div className="sme-card" style={{ background: envMode === "connected" ? "#F6F9FD" : "#FFFFFF" }}>
            <div className="sme-card-head">
              <div>
                <span className="sme-kicker">
                  {envMode === "connected" ? "Unified Finance Operations" : "Fragmented Workflows"}
                </span>
                <h3 className="sme-card-title">
                  {envMode === "connected"
                    ? "Connected Financial & Operational Context"
                    : "Distributed Records & Manual Follow-Ups"}
                </h3>
              </div>
              <span className={`sme-pill-badge ${envMode === "connected" ? "" : "sme-pill-badge--amber"}`}>
                {envMode === "connected" ? "Coordinated" : "Fragmented"}
              </span>
            </div>

            <div className="sme-rows">
              {(envMode === "connected"
                ? [
                    "Related financial information brought together across receivables, payables, and cash",
                    "Contextual transaction records linked to customer orders and supplier POs",
                    "Coordinated review workflows for GST exceptions and bank statement matching",
                    "Shared financial and operational visibility alongside your existing accounting system",
                  ]
                : [
                    "Information distributed across separate spreadsheets, PDFs, and chats",
                    "Repetitive manual cross-checking across ledgers and bank statements",
                    "Customer payment conversations separated from invoice transaction context",
                    "Financial and GST exceptions requiring manual email chasing across teams",
                  ]
              ).map((point) => (
                <div key={point} className="sme-row">
                  <div className="sme-row-sub" style={{ color: "#101828", fontWeight: 500 }}>
                    {point}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: WORKING CAPITAL SCENARIO LAB */}
      <section id="smee-scenario-lab" className="smee-section">
        <div className="smee-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Scenario Lab" title="Working Capital Calculators" />
            <h2 className="smee-display smee-h2">
              Explore what changes in your working capital cycle could mean.
            </h2>
            <p className="smee-lead" style={{ marginBottom: 0 }}>
              Use these two transparent, local-only educational calculators to model DSO sensitivity
              and your Cash Conversion Cycle.
            </p>
          </div>

          <div className="smee-two-col">
            <DsoSensitivitySimulator />
            <CashConversionCycleSimulator />
          </div>
        </div>
      </section>
    </>
  );
}
