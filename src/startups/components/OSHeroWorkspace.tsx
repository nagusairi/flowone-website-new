import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface OSHeroProps {
  onTalkToTeam: () => void;
}

type WorkspaceView = "cash" | "receivables" | "gst" | "copilot";

export function OSHeroWorkspace({ onTalkToTeam }: OSHeroProps) {
  const [wsView, setWsView] = useState<WorkspaceView>("cash");
  const [compareMode, setCompareMode] = useState<"disconnected" | "connected">("connected");

  return (
    <>
      {/* HERO — THE FOUNDER'S FINANCIAL WORKSPACE */}
      <section className="os-hero" id="os-hero" aria-labelledby="os-hero-title">
        <div className="os-container">
          <div style={{ maxWidth: "880px" }}>
            <FlowoneEyebrow badge="STARTUPS" title="FLOWONE FOR STARTUPS" />
            <h1 id="os-hero-title" className="os-h1">
              Build your business.
              <br />
              Not financial complexity.
            </h1>
            <p className="os-lead">
              Connect your finance, operations and compliance workflows from the beginning. Start with what your
              business needs today and introduce more capabilities as you grow.
            </p>
            <div className="os-actions">
              <button type="button" className="os-btn-primary" onClick={onTalkToTeam}>
                <span>Talk to our team</span>
                <span aria-hidden="true">→</span>
              </button>
              <a href="#os-explorer" className="os-btn-secondary">
                <span>Explore the experience</span>
              </a>
            </div>
          </div>

          {/* Interactive 4-View Workspace */}
          <div className="os-workspace" role="region" aria-label="Interactive Financial Workspace Simulation">
            <div className="os-ws-topbar">
              <div className="os-ws-tabs" role="tablist" aria-label="Workspace views">
                {(
                  [
                    { id: "cash", label: "Cash visibility" },
                    { id: "receivables", label: "Receivables" },
                    { id: "gst", label: "GST reconciliation" },
                    { id: "copilot", label: "AI Copilot" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={wsView === tab.id}
                    className="os-ws-tab"
                    onClick={() => setWsView(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="os-pill is-blue">Interactive Simulation · Illustrative Dataset</span>
            </div>

            <div className="os-ws-body" role="tabpanel" aria-live="polite">
              {wsView === "cash" && (
                <>
                  <div className="os-ws-metrics">
                    <div className="os-ws-metric">
                      <span className="os-ws-metric-label">EXPECTED RECEIPTS</span>
                      <span className="os-ws-metric-val">₹14,20,000</span>
                    </div>
                    <div className="os-ws-metric">
                      <span className="os-ws-metric-label">UPCOMING PAYABLES</span>
                      <span className="os-ws-metric-val">₹6,85,000</span>
                    </div>
                    <div className="os-ws-metric" style={{ background: "var(--os-ice)", borderColor: "rgba(24,95,165,0.25)" }}>
                      <span className="os-ws-metric-label">ILLUSTRATIVE NET POSITION</span>
                      <span className="os-ws-metric-val" style={{ color: "var(--os-blue)" }}>
                        ₹7,35,000
                      </span>
                    </div>
                  </div>
                  <div className="os-ws-table">
                    <div className="os-ws-row">
                      <span>Statement Intake (Email &amp; WhatsApp)</span>
                      <span className="os-pill is-green">AI-Assisted Match Ready</span>
                    </div>
                    <div className="os-ws-row">
                      <span>Cash Outlook (14-Day Window)</span>
                      <span className="os-mono">3 receivables cover upcoming vendor payouts</span>
                    </div>
                  </div>
                </>
              )}

              {wsView === "receivables" && (
                <>
                  <div className="os-ws-metrics">
                    <div className="os-ws-metric">
                      <span className="os-ws-metric-label">TOTAL OPEN RECEIVABLES</span>
                      <span className="os-ws-metric-val">₹14,20,000</span>
                    </div>
                    <div className="os-ws-metric">
                      <span className="os-ws-metric-label">OPEN INVOICES</span>
                      <span className="os-ws-metric-val">3 Records</span>
                    </div>
                    <div className="os-ws-metric">
                      <span className="os-ws-metric-label">REVIEW PRIORITY</span>
                      <span className="os-ws-metric-val" style={{ color: "var(--os-amber)" }}>
                        1 Overdue
                      </span>
                    </div>
                  </div>
                  <div className="os-ws-table">
                    <div className="os-ws-row">
                      <span className="os-mono">INV-10482 · ₹5,90,000</span>
                      <span className="os-pill is-amber">4 Days Past Due · Follow-up Ready</span>
                    </div>
                    <div className="os-ws-row">
                      <span className="os-mono">INV-10479 · ₹4,80,000</span>
                      <span className="os-pill is-blue">Due in 3 Days</span>
                    </div>
                    <div className="os-ws-row">
                      <span className="os-mono">INV-10475 · ₹3,50,000</span>
                      <span className="os-pill is-green">Scheduled Net 30</span>
                    </div>
                  </div>
                </>
              )}

              {wsView === "gst" && (
                <>
                  <div className="os-ws-metrics">
                    <div className="os-ws-metric">
                      <span className="os-ws-metric-label">PURCHASE RECORDS</span>
                      <span className="os-ws-metric-val">43 Bills</span>
                    </div>
                    <div className="os-ws-metric">
                      <span className="os-ws-metric-label">MATCHED (BOOKS = 2B)</span>
                      <span className="os-ws-metric-val" style={{ color: "var(--os-green)" }}>
                        42 Matched
                      </span>
                    </div>
                    <div className="os-ws-metric">
                      <span className="os-ws-metric-label">EXCEPTIONS FOR REVIEW</span>
                      <span className="os-ws-metric-val" style={{ color: "var(--os-amber)" }}>
                        1 Exception
                      </span>
                    </div>
                  </div>
                  <div className="os-ws-table">
                    <div className="os-ws-row">
                      <span className="os-mono">Supplier Bill #882 · ₹48,500</span>
                      <span className="os-pill is-amber">Missing in GSTR-2B · Hold ITC Review</span>
                    </div>
                    <div className="os-ws-row">
                      <span className="os-mono">Verified Supplier Bills (42)</span>
                      <span className="os-pill is-green">Ready for Filing Workflow</span>
                    </div>
                  </div>
                </>
              )}

              {wsView === "copilot" && (
                <div className="os-ws-table">
                  <div className="os-ws-row">
                    <div>
                      <strong style={{ display: "block", marginBottom: "0.2rem" }}>
                        Daily Finance Review (Illustrative Simulation)
                      </strong>
                      <span className="os-body">
                        INV-10482 (₹5,90,000) is 4 days overdue and Supplier Bill #882 is missing in GSTR-2B.
                      </span>
                    </div>
                    <span className="os-pill is-violet">AI-Assisted Brief</span>
                  </div>
                  <div className="os-ws-row" style={{ background: "var(--os-ice)" }}>
                    <span>
                      <strong>Suggested Action:</strong> Review overdue follow-up draft for WhatsApp Business / Email.
                    </span>
                    <span className="os-pill is-blue">Human Approval Required</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION TWO — THE STARTUP CHALLENGE */}
      <section className="os-section os-bg-porcelain" id="os-challenge" aria-labelledby="os-challenge-heading">
        <div className="os-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1.5rem", marginBottom: "2rem" }}>
            <div style={{ maxWidth: "700px" }}>
              <FlowoneEyebrow badge="CHALLENGE" title="THE STARTUP CHALLENGE" />
              <h2 id="os-challenge-heading" className="os-h2">
                Growth brings complexity. It doesn&apos;t have to bring chaos.
              </h2>
              <p className="os-lead">
                As customers, suppliers and transactions increase, disconnected financial processes can make it harder to
                maintain visibility and coordination.
              </p>
            </div>

            <div className="os-ws-tabs" role="group" aria-label="Compare operating environments" style={{ background: "var(--os-white)", padding: "0.3rem", borderRadius: "10px", border: "1px solid var(--os-border-strong)" }}>
              <button
                type="button"
                aria-pressed={compareMode === "disconnected"}
                className="os-ws-tab"
                style={compareMode === "disconnected" ? { background: "var(--os-ink)", color: "#FFFFFF" } : undefined}
                onClick={() => setCompareMode("disconnected")}
              >
                Disconnected workflows
              </button>
              <button
                type="button"
                aria-pressed={compareMode === "connected"}
                className="os-ws-tab"
                style={compareMode === "connected" ? { background: "var(--os-blue)", color: "#FFFFFF" } : undefined}
                onClick={() => setCompareMode("connected")}
              >
                Connected workflows
              </button>
            </div>
          </div>

          <div className="os-card" aria-live="polite">
            <span className="os-pill is-blue" style={{ marginBottom: "1rem" }}>
              {compareMode === "disconnected" ? "DISCONNECTED WORKFLOWS" : "CONNECTED WORKFLOWS"}
            </span>
            <div className="os-ws-table">
              {(compareMode === "disconnected"
                ? [
                    "Separate financial records across disconnected folders and sheets.",
                    "Manual payment follow-ups tracked across scattered threads.",
                    "Fragmented customer conversations separated from invoice status.",
                    "Reconciliation exceptions distributed across tools.",
                  ]
                : [
                    "Relevant financial information brought together in one operational view.",
                    "Contextual customer and transaction information linked to each invoice.",
                    "Coordinated financial review workflows with clear status.",
                    "Better visibility into outstanding exceptions before filing or close.",
                  ]
              ).map((point) => (
                <div key={point} className="os-ws-row">
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
