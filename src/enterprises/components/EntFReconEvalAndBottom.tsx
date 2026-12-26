import React, { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";

interface EntFReconEvalAndBottomProps {
  onOpenDemo: (intent?: string) => void;
}

const COLLAB_TEAMS = [
  {
    team: "Finance Controllers",
    focus: "Close readiness, reconciliation accuracy, and ledger integrity across entities.",
  },
  {
    team: "Credit & Collections",
    focus: "Ageing visibility, follow-up discipline, and customer credit hold enforcement.",
  },
  {
    team: "Procurement & Operations",
    focus: "Vendor onboarding, PO-to-GRN matching, and inventory commitment visibility.",
  },
  {
    team: "Executive Leadership",
    focus: "Consolidated cash position, working capital outlook, and exception sign-off.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Does flowOne require replacing our existing ERP or accounting software?",
    a: "No. flowOne is designed to operate alongside Tally, Zoho Books, SAP, and existing spreadsheet workflows, adding operational coordination, reconciliation, and executive visibility without forcing a core system migration.",
  },
  {
    q: "How are bank statements brought into flowOne?",
    a: "Bank statements can be ingested cleanly via email forwarding, WhatsApp document intake, or structured file upload so reconciliation and cash visibility stay current without requiring brittle direct bank feeds.",
  },
  {
    q: "How does flowOne support GST reconciliation for multi-branch businesses?",
    a: "flowOne compares purchase registers, vendor bills, and GSTR-2B records to surface missing invoices, rate mismatches, and input tax credit exceptions before filing.",
  },
  {
    q: "Can approval workflows reflect our internal delegation of authority?",
    a: "Yes. Approval routing can be structured around transaction value thresholds, cost centres, entities, and user roles so exceptions are reviewed by the right decision-makers.",
  },
  {
    q: "How is AI used inside the platform?",
    a: "AI assists with document extraction, reconciliation matching suggestions, and anomaly detection. Every output remains transparent and subject to human review and sign-off.",
  },
  {
    q: "Can we roll out flowOne in phases?",
    a: "Yes. Most enterprises begin with a focused priority—such as receivables and collections or GST reconciliation—and expand into procurement, inventory, and multi-entity intelligence over time.",
  },
  {
    q: "Who inside an enterprise typically uses flowOne?",
    a: "CFOs, finance controllers, accounts receivable and payable teams, GST compliance specialists, procurement managers, and promoters all work from shared operational context with role-scoped access.",
  },
  {
    q: "How do we evaluate flowOne for our specific workflows?",
    a: "Book a focused architecture walkthrough with our team. We review your current ERP setup, entity structure, and operational priorities to outline a practical rollout path.",
  },
];

export const EntFReconEvalAndBottom: React.FC<EntFReconEvalAndBottomProps> = ({ onOpenDemo }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* 9. FINANCIAL ACCURACY & RECONCILIATION */}
      <section className="entf-section" aria-labelledby="entf-recon-heading">
        <div className="entf-container">
          <div className="entf-two-col">
            <div>
              <FlowoneEyebrow badge="ACCURACY" title="Financial Accuracy" />
              <h2 id="entf-recon-heading" className="entf-display entf-h2">
                Reconciliation built into daily operations.
              </h2>
              <p className="entf-body">
                Month-end close slows down when discrepancies are discovered weeks after
                transactions occur. flowOne continuously aligns purchase records, GSTR-2B filings,
                and uploaded bank statements so exceptions are resolved as they arise.
              </p>
            </div>

            <div className="entf-recon-ledger" aria-label="Illustrative reconciliation checkpoints">
              <div
                className="entf-mono"
                style={{ fontSize: "0.72rem", color: "var(--entf-cobalt)", marginBottom: "0.75rem" }}
              >
                RECONCILIATION CHECKPOINTS · ILLUSTRATIVE
              </div>
              <div className="entf-recon-item">
                <span>Purchase Register ↔ GSTR-2B</span>
                <span className="entf-mono" style={{ fontSize: "0.82rem", color: "var(--entf-cobalt)" }}>
                  Continuous Match
                </span>
              </div>
              <div className="entf-recon-item">
                <span>Vendor Invoice ↔ PO & GRN</span>
                <span className="entf-mono" style={{ fontSize: "0.82rem", color: "var(--entf-cobalt)" }}>
                  3-Way Check
                </span>
              </div>
              <div className="entf-recon-item">
                <span>Email / WhatsApp Statements ↔ Ledger</span>
                <span className="entf-mono" style={{ fontSize: "0.82rem", color: "var(--entf-violet)" }}>
                  AI-Assisted Allocation
                </span>
              </div>
              <div className="entf-recon-item">
                <span>Customer Receipts ↔ Ageing</span>
                <span className="entf-mono" style={{ fontSize: "0.82rem", color: "var(--entf-ink)" }}>
                  Real-Time Status
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. ENTERPRISE COLLABORATION */}
      <section className="entf-section entf-section--porcelain" aria-labelledby="entf-collab-heading">
        <div className="entf-container">
          <FlowoneEyebrow badge="TEAMS" title="Enterprise Collaboration" />
          <h2 id="entf-collab-heading" className="entf-display entf-h2">
            One institutional record across four functions.
          </h2>
          <div className="entf-gov-grid">
            {COLLAB_TEAMS.map((item, idx) => (
              <div key={item.team} className="entf-gov-cell">
                <span className="entf-mono" style={{ fontSize: "0.72rem", color: "var(--entf-cobalt)" }}>
                  FUNCTION 0{idx + 1}
                </span>
                <h3 className="entf-display entf-h3" style={{ marginTop: "0.45rem" }}>
                  {item.team}
                </h3>
                <p className="entf-body">{item.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TECHNOLOGY EVALUATION & IMPLEMENTATION APPROACH */}
      <section className="entf-section" aria-labelledby="entf-eval-heading">
        <div className="entf-container">
          <div className="entf-two-col">
            <div>
              <FlowoneEyebrow badge="ROLLOUT" title="Evaluation & Rollout" />
              <h2 id="entf-eval-heading" className="entf-display entf-h2">
                Measured adoption. Zero operational disruption.
              </h2>
              <p className="entf-body">
                Enterprise finance transformations succeed when they respect existing controls and
                deliver measurable clarity early. Our implementation team works alongside your
                controllers to phase in workflows deliberately.
              </p>
            </div>
            <div style={{ borderTop: "1.5px solid var(--entf-ink)" }}>
              {[
                ["Phase 01", "Workflow & ERP Mapping", "Align Tally, Zoho, or SAP structures and approval policies."],
                ["Phase 02", "Core Operational Launch", "Activate priority receivables, payables, or GST reconciliation."],
                ["Phase 03", "Multi-Entity Expansion", "Extend visibility across branches, warehouses, and executive reporting."],
              ].map(([phase, title, desc]) => (
                <div
                  key={phase}
                  style={{
                    paddingBlock: "1.25rem",
                    borderBottom: "1px solid var(--entf-rule)",
                  }}
                >
                  <span className="entf-mono" style={{ fontSize: "0.72rem", color: "var(--entf-cobalt)" }}>
                    {phase}
                  </span>
                  <div style={{ fontSize: "1.1rem", fontWeight: 700, margin: "0.25rem 0" }}>{title}</div>
                  <p className="entf-body">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. FOUNDER PHILOSOPHY (UNDERSTATED) */}
      <section className="entf-section entf-section--porcelain" aria-labelledby="entf-founder-heading">
        <div className="entf-container">
          <div className="entf-founder-grid">
            <div>
              <FlowoneEyebrow badge="PERSPECTIVE" title="Institutional Perspective" />
              <h2 id="entf-founder-heading" className="entf-display entf-h2">
                Built for the businesses that power real commerce.
              </h2>
              <p className="entf-lead">
                &ldquo;Growing enterprises don&rsquo;t fail from lack of ambition—they slow down when
                finance, operations, and compliance drift into separate worlds. flowOne exists to
                restore one dependable source of truth.&rdquo;
              </p>
            </div>
            <div className="entf-founder-portraits">
              <div className="entf-founder-card">
                <img src="/assets/founder-man.jpg" alt="flowOne Co-Founder" loading="lazy" />
              </div>
              <div className="entf-founder-card">
                <img src="/assets/founder-woman.jpg" alt="flowOne Co-Founder" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="entf-section" aria-labelledby="entf-faq-heading">
        <div className="entf-container">
          <FlowoneEyebrow badge="FAQ" title="Enterprise Questions" />
          <h2 id="entf-faq-heading" className="entf-display entf-h2">
            Frequently asked questions
          </h2>

          <div className="entf-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="entf-faq-item">
                  <button
                    type="button"
                    className="entf-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path d="M4 9h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path d="M9 4v10M4 9h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    )}
                  </button>
                  <div className="entf-faq-panel" data-open={isOpen ? "true" : "false"}>
                    <div className="entf-faq-panel-inner">
                      <p className="entf-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. CLOSING MONOLITH CTA */}
      <section className="entf-closing" aria-labelledby="entf-closing-heading">
        <div className="entf-container">
          <div className="entf-closing-inner">
            <FlowoneEyebrow badge="BRIEFING" title="Next Step" />
            <h2 id="entf-closing-heading" className="entf-display entf-hero-title">
              Connected operations.
              <br />
              <span style={{ color: "var(--entf-cobalt)" }}>Greater clarity.</span>
            </h2>
            <p className="entf-lead" style={{ marginInline: "auto" }}>
              Schedule a private enterprise briefing to see how flowOne aligns with your existing
              ERP, governance policies, and working capital priorities.
            </p>
            <div className="entf-actions" style={{ justifyContent: "center" }}>
              <button
                type="button"
                className="entf-btn-primary"
                onClick={() => onOpenDemo("Enterprise Variation F — Closing CTA")}
              >
                Discuss your enterprise requirements
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
