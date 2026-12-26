import { useState } from "react";
import { EnterpriseCloseAndGstLedgers } from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";

interface BottomProps {
  onDemo: () => void;
}

const PRIORITIES = [
  "Customer-to-Cash",
  "GST and reconciliation",
  "Procurement and payables",
  "Inventory intelligence",
  "Financial control",
  "AI-assisted insights",
];

const FAQS = [
  {
    q: "Can flowOne work alongside our existing ERP?",
    a: "Yes. flowOne works alongside supported ERP and accounting platforms including SAP, Tally, and Zoho, connecting upstream workflows and exception reviews without replacing your core ledger.",
  },
  {
    q: "Which financial workflows does flowOne support?",
    a: "Customer-to-Cash, Credit & Collections, Procure-to-Pay, Accounts Payable, Cash & Banking, Bank Reconciliation, GST & Compliance, Inventory Intelligence, and Financial Close.",
  },
  {
    q: "How can flowOne support financial governance?",
    a: "Through configurable workflow approvals, dynamic forms, task management, master data alignment, and structured audit context around financial decisions.",
  },
  {
    q: "What AI capabilities are available?",
    a: "AI Finance Copilot, AI Credit Analyst, Collections Agent, Procurement Assistant, Document Intelligence, and forecasting & predictive insights—all with human review.",
  },
  {
    q: "How are enterprise integration requirements evaluated?",
    a: "During technical discovery, our team assesses your ERP setup, entity structure, and data-exchange scope to recommend an appropriate integration plan.",
  },
  {
    q: "How does flowOne handle bank statement reconciliation?",
    a: "Bank statements received via Email or WhatsApp Business are parsed and matched using AI-assisted matching, with unmatched transactions routed for controller review.",
  },
  {
    q: "Can we begin with selected workflows?",
    a: "Yes. Enterprise engagements can start with high-priority bottlenecks and expand across additional workflows over time.",
  },
  {
    q: "How are enterprise pricing and implementation requirements determined?",
    a: "Pricing and implementation scope depend on active modules, entity structure, transaction volumes, and integration complexity.",
  },
];

export function EntBCloseSecurityAndBottom({ onDemo }: BottomProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* CASH, BANKING AND COMPLIANCE */}
      <section className="entb-section">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Cash, Banking &amp; Compliance</span>
            <h2 className="entb-display entb-h2">Clarity where financial accuracy matters most.</h2>
          </div>
          <EnterpriseCloseAndGstLedgers />
        </div>
      </section>

      {/* FINANCIAL CLOSE & SECURITY EVALUATION */}
      <section className="entb-section entb-section--porcelain">
        <div className="entb-wrap">
          <div className="entb-split">
            <div>
              <span className="ent-mono-label">Close Readiness</span>
              <h2 className="entb-display entb-h2">Financial close begins long before month-end.</h2>
              <p className="entb-lead">
                Source records → Financial context → Reconciliation → Exceptions → Review →
                Financial reporting.
              </p>
            </div>

            <div>
              <span className="ent-mono-label">Technology Evaluation</span>
              <h2 className="entb-display entb-h2">
                Designed for a considered enterprise technology evaluation.
              </h2>
              <p className="entb-lead">
                Review identity &amp; access management, audit context, workflow governance, and
                integration considerations directly with our architects.
              </p>
              <button type="button" className="entb-btn-secondary" onClick={onDemo}>
                Discuss technical &amp; security requirements →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ADOPTION AND EXPANSION */}
      <section className="entb-section">
        <div className="entb-wrap">
          <div
            style={{
              border: "1px solid #DCE3EC",
              borderTop: "2px solid #101828",
              background: "#FAFAFC",
              padding: "clamp(2rem, 4vw, 3rem)",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "2rem",
            }}
          >
            <div style={{ maxWidth: "700px" }}>
              <span className="ent-mono-label">Configurable Engagement</span>
              <h2 className="entb-display entb-h2">Connect what matters first. Expand with purpose.</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1rem" }}>
                {PRIORITIES.map((p) => (
                  <span key={p} className="ent-tag">
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <a href="/pricing/" className="entb-btn-primary">
                Explore pricing →
              </a>
              <button type="button" className="entb-btn-secondary" onClick={onDemo}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="entb-section entb-section--porcelain">
        <div className="entb-wrap">
          <span className="ent-mono-label">Technical FAQ</span>
          <h2 className="entb-display entb-h2">Frequently asked questions.</h2>
          <div className="entb-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="entb-faq-item">
                  <button
                    type="button"
                    className="entb-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`entb-faq-panel ${isOpen ? "entb-faq-panel--open" : ""}`}>
                    <div className="entb-faq-inner">
                      <p className="entb-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION EXPERIENCE */}
      <section className="entb-closing">
        <div className="entb-wrap">
          <div style={{ maxWidth: "740px" }}>
            <span className="ent-mono-label">Enterprise Clarity</span>
            <h2 className="entb-display entb-h2">Connect complexity. Create clarity.</h2>
            <p className="entb-lead">
              Bring together the information, workflows and intelligence your enterprise needs to
              operate with greater visibility and control.
            </p>
            <div className="entb-cta-row">
              <button type="button" className="entb-btn-primary" onClick={onDemo}>
                Discuss your enterprise requirements →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="entb-btn-secondary"
              >
                WhatsApp our team
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
