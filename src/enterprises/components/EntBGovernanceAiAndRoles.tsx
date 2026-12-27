import { useState } from "react";
import {
  EnterpriseExecutiveBrief,
  EnterpriseGovernanceMatrix,
} from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";

const OVERSIGHT_ROLES = [
  {
    id: "cfo",
    index: "01",
    label: "CFO",
    span: "entb-bento-span-5",
    focus: ["Working Capital", "Liquidity Outlook", "Group Governance"],
    signals: ["Receivables", "Liquidity", "Governance"],
    note: "Needs consolidated visibility across receivables, payables, and inventory capital without waiting for manual spreadsheets.",
  },
  {
    id: "controller",
    index: "02",
    label: "Finance Controller",
    span: "entb-bento-span-4",
    focus: ["Close Readiness", "Bank Reconciliation", "Policy Exceptions"],
    signals: ["Statement Intake", "Governance", "Receivables"],
    note: "Monitors unmapped Email/WhatsApp bank statement lines, inter-unit cut-offs, and pending approval sign-offs.",
  },
  {
    id: "procurement",
    index: "03",
    label: "Procurement Leader",
    span: "entb-bento-span-3",
    focus: ["PO Commitments", "Vendor Terms", "GSTR-2B Holds"],
    signals: ["Payables", "GST & Tax"],
    note: "Tracks supplier invoice variances and coordinates with finance on vendor GST compliance holds.",
  },
  {
    id: "operations",
    index: "04",
    label: "Operations Leader",
    span: "entb-bento-span-3",
    focus: ["Plant & Depot Stock", "Fulfilment Timing", "Slow-Moving SKUs"],
    signals: ["Inventory", "Payables"],
    note: "Aligns inventory allocation and reorder decisions with working capital priorities.",
  },
  {
    id: "compliance",
    index: "05",
    label: "Compliance & Tax",
    span: "entb-bento-span-5",
    focus: ["GSTR-2B Matching", "ITC Exceptions", "Audit Context"],
    signals: ["GST & Tax", "Statement Intake", "Governance"],
    note: "Identifies missing supplier filings and tax classification variances ahead of statutory preparation.",
  },
  {
    id: "it",
    index: "06",
    label: "IT & Integration",
    span: "entb-bento-span-4",
    focus: ["ERP Coexistence", "IAM Governance", "Channel Setup"],
    signals: ["ERP Core", "Governance"],
    note: "Evaluates Tally, Zoho, SAP, Email, and WhatsApp Business integration architecture.",
  },
] as const;

const SHARED_FABRIC_NODES = [
  "Receivables",
  "Payables",
  "Inventory",
  "GST & Tax",
  "Statement Intake",
  "Governance",
  "Liquidity",
  "ERP Core",
] as const;

export function EntBGovernanceAiAndRoles() {
  const [activeRoleId, setActiveRoleId] = useState<string>(OVERSIGHT_ROLES[0].id);
  const activeRole =
    OVERSIGHT_ROLES.find((r) => r.id === activeRoleId) || OVERSIGHT_ROLES[0];

  return (
    <>
      {/* GOVERNANCE LAYER */}
      <section className="entb-section entb-section--porcelain">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Layer 04 · Governance & Controls</span>
            <h2 className="entb-display entb-h2">Bring control into the flow of work.</h2>
            <p className="entb-lead" style={{ marginBottom: 0 }}>
              Workflow automation, approvals, dynamic forms, task management, master data,
              identity &amp; access management, and audit context connected to financial records.
            </p>
          </div>
          <EnterpriseGovernanceMatrix />
        </div>
      </section>

      {/* ENTERPRISE INTELLIGENCE LAYER */}
      <section className="entb-section entb-section--lavender">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Layer 05 · Enterprise Intelligence</span>
            <h2 className="entb-display entb-h2">
              See the wider implications of every financial signal.
            </h2>
          </div>
          <EnterpriseExecutiveBrief />
        </div>
      </section>

      {/* ENTERPRISE OVERSIGHT — Deconstructed Bento Grid + Technical Editorial Framing */}
      <section className="entb-section" aria-labelledby="entb-oversight-heading">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2.25rem" }}>
            <span className="ent-mono-label">Executive Oversight</span>
            <h2 id="entb-oversight-heading" className="entb-display entb-h2">
              Different responsibilities. Shared financial context.
            </h2>
          </div>

          <div className="entb-oversight-frame">
            {/* Left Technical Editorial Margin Rail */}
            <aside className="entb-oversight-rail" aria-label="Technical Editorial Spec">
              <div className="entb-rail-block">
                <span className="entb-rail-k">OVERSIGHT // 04</span>
                <span className="entb-rail-v">
                  Deconstructed Bento
                  <br />
                  12-Col Asymmetric
                </span>
              </div>
              <div className="entb-rail-block">
                <span className="entb-rail-k">ACTIVE PERSPECTIVE</span>
                <span className="entb-rail-v">
                  {activeRole.index} · {activeRole.label}
                </span>
              </div>
              <div className="entb-rail-block">
                <span className="entb-rail-k">FABRIC SOURCE</span>
                <span className="entb-rail-v">
                  Single Shared Record
                  <br />
                  6 Role Views
                </span>
              </div>
            </aside>

            {/* Right Deconstructed Bento Grid */}
            <div className="entb-bento-grid" role="region" aria-label="Enterprise Role Oversight Bento Grid">
              {/* Top-Left: Active Role Spotlight (7 cols) */}
              <div className="entb-bento-cell entb-bento-cell--spotlight">
                <div>
                  <div className="entb-bento-meta" style={{ color: "#185FA5", marginBottom: "0.6rem" }}>
                    <span>ROLE {activeRole.index} / 06 · ACTIVE VIEW</span>
                    <span>SHARED CONTEXT</span>
                  </div>
                  <h3 className="entb-display entb-h3" style={{ marginBottom: "0.65rem" }}>
                    {activeRole.label}
                  </h3>
                  <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.65, color: "#1F2937" }}>
                    {activeRole.note}
                  </p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {activeRole.focus.map((f) => (
                    <span key={f} className="ent-tag ent-tag--blue">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Top-Right: Shared Context Signal Matrix (5 cols) */}
              <div className="entb-bento-cell entb-bento-cell--context">
                <div className="entb-bento-meta">
                  <span>CONNECTED SIGNALS</span>
                  <span style={{ color: "#534AB7" }}>{activeRole.signals.length} LINKED</span>
                </div>
                <div className="entb-context-nodes" aria-label="Connected financial domains">
                  {SHARED_FABRIC_NODES.map((node) => {
                    const isLit = (activeRole.signals as readonly string[]).includes(node);
                    return (
                      <div
                        key={node}
                        className={`entb-context-node ${isLit ? "entb-context-node--lit" : ""}`}
                      >
                        <span>{node}</span>
                        <span aria-hidden="true">{isLit ? "●" : "○"}</span>
                      </div>
                    );
                  })}
                </div>
                <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "0.7rem", color: "#64748B" }}>
                  Select any role cell below to inspect its financial fabric alignment.
                </span>
              </div>

              {/* Bottom Asymmetric Bento Role Cells */}
              {OVERSIGHT_ROLES.map((role) => {
                const isActive = role.id === activeRole.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveRoleId(role.id)}
                    className={`entb-bento-cell entb-bento-role ${role.span} ${
                      isActive ? "entb-bento-role--active" : ""
                    }`}
                  >
                    <div className="entb-bento-meta" style={{ width: "100%" }}>
                      <span>ROLE {role.index}</span>
                      <span>{isActive ? "ACTIVE" : "SELECT →"}</span>
                    </div>
                    <h4 className="entb-bento-role-title">{role.label}</h4>
                    <div className="entb-bento-role-tags">
                      {role.focus.slice(0, 2).map((tag) => (
                        <span key={tag} className="entb-bento-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CONNECTED COLLABORATION */}
      <section className="entb-section entb-section--porcelain">
        <div className="entb-wrap">
          <div className="entb-split">
            <div>
              <span className="ent-mono-label">Connected Collaboration</span>
              <h2 className="entb-display entb-h2">
                Keep communication connected to business activity.
              </h2>
              <p className="entb-lead" style={{ marginBottom: 0 }}>
                Connect Email, WhatsApp Business, flowOne Connect, Communication Hub, notes,
                document sharing, and collaborative tasks directly to underlying business records.
              </p>
            </div>

            <div className="ent-exhibit">
              <div className="ent-table-wrap">
                <table className="ent-table">
                  <thead>
                    <tr>
                      <th>Record</th>
                      <th>Conversation &amp; Task Context</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 700 }}>
                        ENT-INV-9041
                      </td>
                      <td>
                        WhatsApp Business &amp; Email follow-up linked to West Zone Distribution
                        credit hold task.
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 700 }}>
                        AP-7741
                      </td>
                      <td>
                        Procurement &amp; Finance Controller notes attached to PO-4410 rate variance
                        approval.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
