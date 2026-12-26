import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

const CAPABILITY_GROUPS = [
  {
    id: "c2c",
    name: "Customer-to-Cash",
    items: ["Invoicing and receivables", "Credit Management", "Collections", "Customer payment coordination"],
    problem: "Reduces delayed follow-ups and disconnected invoice status between sales and finance.",
    previewLabel: "INV-10482 · ₹5,90,000 · Follow-up & receipt tracked",
    href: "#os-workflow",
  },
  {
    id: "p2p",
    name: "Procure-to-Pay",
    items: ["Procurement", "Accounts Payable", "Vendor Management", "Supplier financial workflows"],
    problem: "Brings purchase orders, vendor bills, and approval gates into one structured flow.",
    previewLabel: "PO-319 · Supplier Bill #882 · Policy review ready",
    href: "#os-growth-sim",
  },
  {
    id: "cash",
    name: "Cash & Banking",
    items: ["Bank statement intake", "AI-assisted reconciliation", "Cash visibility", "Forecasting"],
    problem: "Combines Email/WhatsApp statement intake with expected receipts and upcoming payables.",
    previewLabel: "Expected ₹14,20,000 − Payables ₹6,85,000 = ₹7,35,000 (Illustrative)",
    href: "#os-hero",
  },
  {
    id: "gst",
    name: "GST & Compliance",
    items: ["GST reconciliation", "Input Tax Credit review", "Filing workflows"],
    problem: "Surfaces Books vs. GSTR-2B mismatches early so teams review exceptions before filing.",
    previewLabel: "42 Matched · 1 Exception flagged for ITC review",
    href: "#os-hero",
  },
  {
    id: "ops",
    name: "Business Operations",
    items: ["Inventory Intelligence", "Warehouse", "Expense Management", "Asset Management"],
    problem: "Connects stock movement, operational expenses, and finance records as volume scales.",
    previewLabel: "Multi-location stock & expense visibility aligned",
    href: "#os-growth-sim",
  },
  {
    id: "intel",
    name: "Financial Intelligence",
    items: ["Document Intelligence", "AI Copilot and Agents", "Predictive Insights", "Reporting and financial controls"],
    problem: "Cuts manual data entry and highlights anomalies while keeping humans in control of approvals.",
    previewLabel: "Document fields extracted · Copilot review brief ready",
    href: "#os-copilot",
  },
  {
    id: "collab",
    name: "Communication and Collaboration",
    items: ["flowOne Connect", "WhatsApp Business and email workflows", "Contextual collaboration and task coordination"],
    problem: "Keeps customer payment reminders and internal finance reviews tied to the underlying record.",
    previewLabel: "WhatsApp Business & Email threads linked to INV-10482",
    href: "#os-integrations",
  },
] as const;

const WORKFLOW_STAGES = [
  {
    id: 1,
    title: "1. Customer order",
    doc: "SO-10482",
    amount: "₹5,90,000",
    state: "Order Confirmed",
    detail: "Commercial order recorded with buyer GSTIN, line items, and Net 30 payment terms.",
  },
  {
    id: 2,
    title: "2. Invoice",
    doc: "INV-10482",
    amount: "₹5,90,000",
    state: "GST-Ready Invoice",
    detail: "Invoice generated from SO-10482 with consistent tax and line-item context.",
  },
  {
    id: 3,
    title: "3. Receivables",
    doc: "INV-10482 · Due 15 Jan",
    amount: "₹5,90,000 Open",
    state: "Aging Tracked",
    detail: "Open balance appears in receivables queue with due-date tracking and review priority.",
  },
  {
    id: 4,
    title: "4. Collections",
    doc: "WhatsApp / Email Notice",
    amount: "₹5,90,000",
    state: "Follow-Up Sent",
    detail: "Finance team approves a polite payment reminder over WhatsApp Business or Email.",
  },
  {
    id: 5,
    title: "5. Recorded payment",
    doc: "Receipt #R-409",
    amount: "₹5,90,000 Received",
    state: "Payment Logged",
    detail: "Customer payment receipt is recorded against INV-10482.",
  },
  {
    id: 6,
    title: "6. Reconciliation & visibility",
    doc: "Statement Intake Match",
    amount: "₹5,90,000 Realised",
    state: "Human-Reviewed",
    detail: "Email/WhatsApp bank statement intake matched via AI-assisted reconciliation and reflected in cash view.",
  },
] as const;

export function OSPlatformAndWorkflow() {
  const [selectedGroupId, setSelectedGroupId] = useState<string>(CAPABILITY_GROUPS[0].id);
  const [selectedStageId, setSelectedStageId] = useState<number>(1);

  const activeGroup = CAPABILITY_GROUPS.find((g) => g.id === selectedGroupId) ?? CAPABILITY_GROUPS[0];
  const activeStage = WORKFLOW_STAGES.find((s) => s.id === selectedStageId) ?? WORKFLOW_STAGES[0];

  return (
    <>
      {/* SECTION THREE — THE INTERACTIVE PLATFORM EXPLORER */}
      <section className="os-section os-bg-white" id="os-explorer" aria-labelledby="os-explorer-heading">
        <div className="os-container">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="PLATFORM" title="INTERACTIVE PLATFORM EXPLORER" />
            <h2 id="os-explorer-heading" className="os-h2">
              One platform. Connected possibilities.
            </h2>
          </div>

          <div className="os-grid-12">
            <div className="os-col-5" style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }} role="tablist" aria-label="Capability groups">
              {CAPABILITY_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedGroupId === group.id}
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`os-list-btn ${selectedGroupId === group.id ? "is-active" : ""}`}
                >
                  <strong>{group.name}</strong>
                  <span className="os-mono" style={{ fontSize: "0.72rem", color: "var(--os-blue)" }}>
                    {group.items.length} capabilities
                  </span>
                </button>
              ))}
            </div>

            <div className="os-col-7">
              <div className="os-card" role="tabpanel" aria-live="polite">
                <span className="os-pill is-blue" style={{ marginBottom: "0.75rem" }}>
                  CAPABILITY GROUP · {activeGroup.name.toUpperCase()}
                </span>
                <h3 className="os-h3">{activeGroup.name}</h3>
                <p className="os-body" style={{ color: "var(--os-graphite)", marginBottom: "1rem" }}>
                  <strong>Business problem addressed:</strong> {activeGroup.problem}
                </p>

                <div className="os-ws-table" style={{ marginBottom: "1rem" }}>
                  {activeGroup.items.map((item) => (
                    <div key={item} className="os-ws-row">
                      <span>{item}</span>
                      <span className="os-mono" style={{ fontSize: "0.72rem", color: "var(--os-blue)" }}>
                        Included in module
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                  <span className="os-mono" style={{ fontSize: "0.78rem", color: "var(--os-muted)" }}>
                    Illustrative view: {activeGroup.previewLabel}
                  </span>
                  <a href={activeGroup.href} className="os-mono" style={{ fontSize: "0.78rem", color: "var(--os-blue)", fontWeight: 600 }}>
                    Explore workflow →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION FOUR — FOLLOW THE FINANCIAL WORKFLOW */}
      <section className="os-section os-bg-soft" id="os-workflow" aria-labelledby="os-workflow-heading">
        <div className="os-container">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="WORKFLOW" title="FOLLOW THE FINANCIAL WORKFLOW" />
            <h2 id="os-workflow-heading" className="os-h2">
              See how financial work connects.
            </h2>
            <p className="os-lead">
              Select any stage below to inspect how a single Customer-to-Cash transaction (SO-10482 · ₹5,90,000) carries
              context across documents and teams.
            </p>
          </div>

          <div className="os-workflow-strip" role="tablist" aria-label="Customer-to-Cash stages">
            {WORKFLOW_STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={selectedStageId === st.id}
                onClick={() => setSelectedStageId(st.id)}
                className={`os-stage-btn ${selectedStageId === st.id ? "is-active" : ""}`}
              >
                <span className="os-mono" style={{ fontSize: "0.68rem", display: "block", opacity: 0.85 }}>
                  STAGE 0{st.id}
                </span>
                <strong style={{ fontSize: "0.86rem" }}>{st.title.replace(/^\d+\.\s*/, "")}</strong>
              </button>
            ))}
          </div>

          <div className="os-card" role="tabpanel" aria-live="polite">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <h3 className="os-h3" style={{ margin: 0 }}>{activeStage.title}</h3>
              <span className="os-pill is-blue">Illustrative · {activeStage.state}</span>
            </div>
            <p className="os-lead" style={{ marginBottom: "1rem" }}>{activeStage.detail}</p>
            <div className="os-ws-table">
              <div className="os-ws-row">
                <span>Linked Reference</span>
                <strong className="os-mono">{activeStage.doc}</strong>
              </div>
              <div className="os-ws-row">
                <span>Transaction Value</span>
                <strong className="os-mono">{activeStage.amount}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
