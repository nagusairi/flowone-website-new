import { useState } from "react";
import { EnterpriseIntegrationExhibit } from "../../components/enterprise-visuals/EnterpriseExhibits";
import { EnterpriseCloseAndGstLedgers } from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";
import { GeometricTransformationSculpture } from "../../components/enterprise-visuals/EnterpriseTransformationDiagrams";

interface BottomProps {
  onDemo: () => void;
}

const ADOPTION_PHASES = [
  "Business requirement assessment",
  "Workflow evaluation",
  "Integration discovery",
  "Configuration planning",
  "Validation and adoption",
];

const FAQS = [
  {
    q: "How does flowOne work alongside existing ERP systems?",
    a: "flowOne complements supported ERP and accounting setups including Tally, Zoho, and SAP by connecting upstream approvals, collections, document intelligence, and exception workflows.",
  },
  {
    q: "Which finance and operational workflows are supported?",
    a: "Customer-to-Cash, Credit & Collections, Procure-to-Pay, Accounts Payable, Cash & Banking, Bank Reconciliation, GST & Compliance, Inventory Intelligence, and Financial Close.",
  },
  {
    q: "How are enterprise integration requirements assessed?",
    a: "During discovery, our team evaluates your ERP editions, entity structure, and data-exchange scope to plan an appropriate integration architecture.",
  },
  {
    q: "What AI-assisted capabilities are available?",
    a: "AI Finance Copilot, AI Credit Analyst, Collections Agent, Procurement Assistant, Document Intelligence, and predictive insights—all with human authorization.",
  },
  {
    q: "How does flowOne support governance and approvals?",
    a: "Through configurable workflows, dynamic forms, task management, master data alignment, and structured audit context.",
  },
  {
    q: "How does bank statement reconciliation work?",
    a: "Bank statements received via Email or WhatsApp Business undergo AI-assisted matching, with unmatched entries routed for controller review.",
  },
  {
    q: "How are adoption and implementation structured?",
    a: "Engagements begin with requirement assessment and workflow evaluation, progressing through configuration planning and team validation.",
  },
  {
    q: "How is enterprise pricing determined?",
    a: "Pricing depends on active modules, entity structure, transaction volumes, and integration scope. Contact our team to discuss your requirements.",
  },
];

export function EntDIntegrationCloseAndBottom({ onDemo }: BottomProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* INTEGRATION WITHOUT UNNECESSARY DISRUPTION */}
      <section className="entd-section">
        <div className="entd-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Systems Integration</span>
            <h2 className="entd-display entd-h2">Transform how systems work together.</h2>
          </div>
          <EnterpriseIntegrationExhibit />
        </div>
      </section>

      {/* FINANCIAL ACCURACY AND REVIEW */}
      <section className="entd-section entd-section--porcelain">
        <div className="entd-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Bank &amp; GST Reconciliation</span>
            <h2 className="entd-display entd-h2">Connect the information behind every financial record.</h2>
          </div>
          <EnterpriseCloseAndGstLedgers />
        </div>
      </section>

      {/* FINANCIAL CLOSE & COLLABORATION */}
      <section className="entd-section">
        <div className="entd-wrap">
          <div className="entd-split">
            <div>
              <span className="ent-mono-label">Financial Close</span>
              <h2 className="entd-display entd-h2">Bring operational context into financial close.</h2>
              <p className="entd-lead">
                Operational records → Financial information → Reconciliation → Exception review →
                Financial close activities via Accounting Hub and Financial Close &amp; Controls.
              </p>
            </div>

            <div>
              <span className="ent-mono-label">Cross-Functional Collaboration</span>
              <h2 className="entd-display entd-h2">
                From disconnected conversations to connected work.
              </h2>
              <p className="entd-lead" style={{ marginBottom: 0 }}>
                flowOne Connect and Communication Hub keep Email, WhatsApp Business, notes, shared
                documents, and collaborative tasks linked to finance and operations records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ENTERPRISE ADOPTION & SECURITY EVALUATION */}
      <section className="entd-section entd-section--ice">
        <div className="entd-wrap">
          <div className="entd-split">
            <div>
              <span className="ent-mono-label">Engagement Framework</span>
              <h2 className="entd-display entd-h2">
                Transformation starts with the right business priorities.
              </h2>
              <ol style={{ margin: "0 0 1.5rem", paddingLeft: "1.2rem", lineHeight: 1.85, color: "#1F2937" }}>
                {ADOPTION_PHASES.map((ph) => (
                  <li key={ph}>{ph}</li>
                ))}
              </ol>
              <a href="/pricing/" className="entd-btn-primary">
                Explore pricing →
              </a>
            </div>

            <div className="ent-exhibit--porcelain">
              <span className="ent-mono-label">Security &amp; Evaluation</span>
              <h3 className="entd-display" style={{ fontSize: "2.25rem", margin: "0.4rem 0 0.75rem" }}>
                Built for enterprise technical evaluation.
              </h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.65, color: "#374151" }}>
                Discuss identity &amp; access management, audit context, workflow governance, and
                integration assessment directly with our engineering and implementation teams.
              </p>
              <button type="button" className="entd-btn-secondary" onClick={onDemo}>
                Discuss technical evaluation →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="entd-section">
        <div className="entd-wrap">
          <span className="ent-mono-label">Transformation FAQ</span>
          <h2 className="entd-display entd-h2">Frequently asked questions.</h2>
          <div className="entd-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="entd-faq-item">
                  <button
                    type="button"
                    className="entd-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`entd-faq-panel ${isOpen ? "entd-faq-panel--open" : ""}`}>
                    <div className="entd-faq-inner">
                      <p className="entd-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION SECTION */}
      <section className="entd-closing">
        <div className="entd-wrap">
          <div className="entd-split">
            <div>
              <span className="ent-mono-label">Connected Enterprise</span>
              <h2 className="entd-display entd-h2">Move forward as one connected enterprise.</h2>
              <p className="entd-lead">
                Tell us which financial and operational workflows you want to transform. Let&apos;s
                explore how flowOne can help.
              </p>
              <div className="entd-cta-row">
                <button type="button" className="entd-btn-primary" onClick={onDemo}>
                  Discuss your enterprise requirements →
                </button>
                <a
                  href="https://wa.me/919000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="entd-btn-secondary"
                >
                  WhatsApp our team
                </a>
              </div>
            </div>

            <GeometricTransformationSculpture assembled />
          </div>
        </div>
      </section>
    </>
  );
}
