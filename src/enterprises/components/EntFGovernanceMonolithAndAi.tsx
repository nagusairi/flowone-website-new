import React from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { IntelligenceStack3D } from "../../components/enterprise-visuals/IntelligenceStack3D";

const GOVERNANCE_CONTROLS = [
  {
    code: "01",
    title: "Approval Hierarchies",
    detail:
      "Route purchase orders, credit extensions, and vendor payments through structured multi-step sign-offs aligned with internal authority matrices.",
  },
  {
    code: "02",
    title: "Policy Thresholds",
    detail:
      "Flag exceptions automatically when order values, credit limits, or payment terms deviate from established commercial policy.",
  },
  {
    code: "03",
    title: "Documented Audit Trails",
    detail:
      "Preserve an attributable record of every submission, modification, approval, and supporting document for internal review.",
  },
  {
    code: "04",
    title: "Role-Scoped Access",
    detail:
      "Separate visibility across finance controllers, collections teams, procurement, and executive leadership by entity and function.",
  },
];

const EXISTING_SYSTEMS = [
  { name: "Tally", role: "Accounting & Ledgers", detail: "Synchronize vouchers, masters, and trial balance context." },
  { name: "Zoho Books", role: "Cloud Accounting", detail: "Connect invoices, bills, and chart-of-accounts structure." },
  { name: "SAP & ERP", role: "Enterprise Core", detail: "Extend operational workflows without disrupting core postings." },
  { name: "Excel & CSV", role: "Structured Schedules", detail: "Ingest legacy trackers and multi-branch sheets cleanly." },
  { name: "Email & WhatsApp", role: "Statement & Doc Intake", detail: "Receive bank statements and vendor bills directly into workflows." },
];

export const EntFGovernanceMonolithAndAi: React.FC = () => {
  return (
    <>
      {/* 5. ENTERPRISE GOVERNANCE */}
      <section className="entf-section" aria-labelledby="entf-gov-heading">
        <div className="entf-container">
          <FlowoneEyebrow badge="GOVERNANCE" title="Enterprise Governance" />
          <h2 id="entf-gov-heading" className="entf-display entf-h2">
            Control without operational friction.
          </h2>
          <p className="entf-lead">
            Enforce financial discipline across branches, warehouses, and business units without
            slowing down day-to-day commercial execution.
          </p>

          <div className="entf-gov-grid">
            {GOVERNANCE_CONTROLS.map((ctrl) => (
              <article key={ctrl.code} className="entf-gov-cell">
                <span className="entf-mono" style={{ fontSize: "0.75rem", color: "var(--entf-cobalt)" }}>
                  CONTROL {ctrl.code}
                </span>
                <h3 className="entf-display entf-h3" style={{ marginTop: "0.5rem" }}>
                  {ctrl.title}
                </h3>
                <p className="entf-body">{ctrl.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. THE ANATOMY OF PRECISION — 3D Intelligence Stack */}
      <section
        className="entf-section entf-section--porcelain"
        aria-labelledby="entf-anatomy-heading"
      >
        <div className="entf-container">
          <div style={{ maxWidth: "740px", marginBottom: "2.5rem" }}>
            <FlowoneEyebrow badge="ARCHITECTURE" title="The Anatomy of Precision" />
            <h2 id="entf-anatomy-heading" className="entf-display entf-h2">
              Five architectural planes. One coherent operating model.
            </h2>
            <p className="entf-lead">
              Explore how existing accounting systems, commercial operations, financial controls,
              and executive intelligence align into a unified structure.
            </p>
          </div>

          <IntelligenceStack3D material="precision-monolith" />
        </div>
      </section>

      {/* 7. AI INTELLIGENCE */}
      <section className="entf-section" aria-labelledby="entf-ai-heading">
        <div className="entf-container">
          <FlowoneEyebrow badge="INTELLIGENCE" title="AI-Assisted Intelligence" />
          <h2 id="entf-ai-heading" className="entf-display entf-h2">
            Surface what requires human judgement.
          </h2>
          <p className="entf-lead">
            flowOne uses AI selectively to detect reconciliation variances, overdue exposure, and
            exception patterns—keeping finance leaders in full command of every decision.
          </p>

          <div className="entf-ai-exhibit">
            <div>
              <span
                className="entf-mono"
                style={{ fontSize: "0.75rem", color: "var(--entf-violet)", fontWeight: 600 }}
              >
                EXCEPTION BRIEF · ILLUSTRATIVE ANALYTICAL VIEW
              </span>
              <h3 className="entf-display entf-h3" style={{ marginTop: "0.65rem" }}>
                Human-in-the-loop financial review
              </h3>
              <p className="entf-body">
                Rather than opaque automation, every insight cites the exact invoice, purchase
                order, or GSTR-2B entry behind it so controllers can verify and act with confidence.
              </p>
            </div>

            <div className="entf-ai-ledger" aria-label="Illustrative exception signals">
              <div className="entf-ai-ledger-row">
                <span>GSTR-2B vs Books Variance</span>
                <span className="entf-mono" style={{ color: "var(--entf-violet)", fontWeight: 600 }}>
                  14 Invoices Flagged
                </span>
              </div>
              <div className="entf-ai-ledger-row">
                <span>Credit Limit Breach Review</span>
                <span className="entf-mono" style={{ color: "var(--entf-cobalt)", fontWeight: 600 }}>
                  3 Accounts · Hold Pending
                </span>
              </div>
              <div className="entf-ai-ledger-row">
                <span>PO vs GRN Quantity Delta</span>
                <span className="entf-mono" style={{ color: "var(--entf-ink)", fontWeight: 600 }}>
                  2 Shipments · Verified
                </span>
              </div>
              <div className="entf-ai-ledger-row">
                <span>Unallocated Bank Receipts</span>
                <span className="entf-mono" style={{ color: "var(--entf-cobalt)", fontWeight: 600 }}>
                  ₹18.4L · Match Suggested
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. EXISTING BUSINESS SYSTEMS */}
      <section className="entf-section entf-section--porcelain" aria-labelledby="entf-systems-heading">
        <div className="entf-container">
          <FlowoneEyebrow badge="CONTINUITY" title="System Continuity" />
          <h2 id="entf-systems-heading" className="entf-display entf-h2">
            Built around the systems your teams already trust.
          </h2>
          <p className="entf-lead">
            Adopt flowOne alongside your current accounting software and statement workflows without
            disrupting statutory books.
          </p>

          <div className="entf-systems-strip">
            {EXISTING_SYSTEMS.map((sys) => (
              <div key={sys.name} className="entf-system-col">
                <div className="entf-mono" style={{ fontSize: "0.7rem", color: "var(--entf-cobalt)" }}>
                  {sys.role}
                </div>
                <div style={{ fontSize: "1.2rem", fontWeight: 700, margin: "0.45rem 0" }}>
                  {sys.name}
                </div>
                <p className="entf-body" style={{ fontSize: "0.9rem" }}>
                  {sys.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
