import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  BusinessControlStackDiagram,
  FinanceOpsArchitectureDiagram,
} from "../../components/sme-visuals/SmeDiagrams";
import { SmeCopilotSimulation } from "../../components/sme-visuals/SmeDashboards";

const STACK_DETAILS = [
  {
    id: "financial-foundation",
    name: "Financial Foundation",
    capabilities: ["Accounting Hub", "Document Intelligence", "Reporting"],
    priority: "Establish clean ledger structure, extracted documents, and consistent reporting.",
    href: "/platform/document-intelligence/",
  },
  {
    id: "working-capital",
    name: "Working Capital",
    capabilities: [
      "Customer-to-Cash",
      "Receivables & Collections",
      "Credit Management",
      "Cash & Banking",
      "Accounts Payable",
    ],
    priority: "Improve cash visibility, collection coordination, and supplier commitment tracking.",
    href: "/solutions/customer-to-cash/",
  },
  {
    id: "connected-operations",
    name: "Connected Operations",
    capabilities: ["Procurement", "Vendor Management", "Inventory Intelligence", "Warehouse"],
    priority: "Align purchasing, supplier workflows, and stock visibility with finance.",
    href: "/solutions/procure-to-pay/",
  },
  {
    id: "governance-control",
    name: "Governance & Control",
    capabilities: [
      "GST & Compliance",
      "Bank Reconciliation",
      "Workflow Automation & Approvals",
      "Financial Close & Controls",
    ],
    priority: "Catch GSTR-2B exceptions, reconcile Email/WhatsApp statements, and tighten close.",
    href: "/solutions/gst-compliance/",
  },
  {
    id: "ai-intelligence",
    name: "AI Intelligence",
    capabilities: ["Finance Copilot", "AI Agents", "Forecasting", "Predictive Insights"],
    priority: "Surface exceptions and cash priorities with human-in-the-loop review.",
    href: "/ai/finance-copilot/",
  },
];

export function SmeCOpsStackAndAi() {
  const [stackLayer, setStackLayer] = useState("governance-control");
  const currentStack =
    STACK_DETAILS.find((s) => s.id === stackLayer) || STACK_DETAILS[3];

  return (
    <>
      {/* SECTION 06: BUILD CONTROL INTO OPERATIONS */}
      <section className="smec-section smec-section--porcelain">
        <div className="smec-wrap">
          <div className="smec-split">
            <div>
              <FlowoneEyebrow badge="Operations + Finance" title="Shared Context" />
              <h2 className="smec-display smec-h2">
                Operations and finance should work with shared context.
              </h2>
              <p className="smec-lead">
                Procurement, inventory, warehouse activities, customer orders, receivables, payables,
                and cash visibility connect through shared operational references without replacing
                team accountability.
              </p>
              <a href="/solutions/procure-to-pay/" className="smec-btn-secondary">
                Explore Procure-to-Pay →
              </a>
            </div>
            <FinanceOpsArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* SECTION 07: THE BUSINESS CONTROL STACK */}
      <section className="smec-section">
        <div className="smec-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Conceptual Stack" title="The Business Control Stack" />
            <h2 className="smec-display smec-h2">A stronger structure for a growing business.</h2>
            <p className="smec-lead" style={{ marginBottom: 0 }}>
              Select any conceptual layer below to explore relevant capabilities. These layers
              illustrate how workflows relate—not fixed subscription bundles or a mandatory sequence.
            </p>
          </div>

          <div className="smec-split">
            <BusinessControlStackDiagram selectedId={stackLayer} onSelect={setStackLayer} />

            <div
              style={{
                background: "#FAFAFC",
                border: "1px solid #DCE3EC",
                borderRadius: "6px",
                padding: "2rem",
              }}
            >
              <span className="sme-kicker">Selected Layer</span>
              <h3 className="smec-display smec-h3">{currentStack.name}</h3>
              <p style={{ margin: "0 0 1.25rem", color: "#374151", lineHeight: 1.6 }}>
                {currentStack.priority}
              </p>
              <ul style={{ margin: "0 0 1.5rem", paddingLeft: "1.2rem", lineHeight: 1.8 }}>
                {currentStack.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
              <a href={currentStack.href} className="smec-btn-secondary">
                Explore {currentStack.name} →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: INTELLIGENCE WITH CONTEXT */}
      <section className="smec-section smec-section--porcelain">
        <div className="smec-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Decision Framework" title="Intelligence With Context" />
            <h2 className="smec-display smec-h2">
              Better financial decisions begin with better context.
            </h2>
            <p className="smec-lead" style={{ marginBottom: 0 }}>
              Financial information → AI-assisted analysis → Human review. Explore simulated SME
              scenarios below.
            </p>
          </div>
          <SmeCopilotSimulation />
        </div>
      </section>

      {/* SECTION 09: COMMUNICATION AND COLLABORATION */}
      <section className="smec-section">
        <div className="smec-wrap">
          <div className="smec-split">
            <div>
              <FlowoneEyebrow badge="flowOne Connect" title="Communication & Collaboration" />
              <h2 className="smec-display smec-h2">
                Keep financial conversations connected to the relevant work.
              </h2>
              <p className="smec-lead">
                Link customer invoices, Email threads, WhatsApp Business updates, supporting
                documents, and financial review tasks in one structured workspace.
              </p>
              <div
                style={{
                  background: "#EAF3FC",
                  border: "1px solid #CFE2F7",
                  borderRadius: "6px",
                  padding: "1rem 1.25rem",
                  fontSize: "0.94rem",
                  lineHeight: 1.6,
                  color: "#1F2937",
                }}
              >
                <strong style={{ color: "#185FA5" }}>WhatsApp Coexistence:</strong> Confirmed
                support allows using the same WhatsApp Business number with both the Business App
                and API, subject to applicable setup and onboarding eligibility.
              </div>
            </div>

            <div className="sme-card">
              <div className="sme-rows">
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">INV-20418 · Customer Payment Thread</div>
                    <div className="sme-row-sub">WhatsApp Business · Partial NEFT UTR attached</div>
                  </div>
                  <span className="sme-pill-badge">Review Task</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">BILL-4412 · Supplier GST Query</div>
                    <div className="sme-row-sub">Email · GSTR-2B follow-up linked to AP hold</div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--amber">Awaiting Reply</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
