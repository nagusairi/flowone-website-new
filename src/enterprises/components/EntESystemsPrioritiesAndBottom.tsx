import { useState } from "react";
import { EnterpriseIntegrationExhibit } from "../../components/enterprise-visuals/EnterpriseExhibits";
import { EnterprisePrioritySelector } from "../../components/enterprise-visuals/EnterpriseDecisionTheatre";
import { DecisionScenario } from "../../data/illustrative-enterprise-data/enterpriseDataset";

interface BottomProps {
  onDemo: () => void;
  scenario: DecisionScenario;
  priorities: string[];
  onPrioritiesChange: (list: string[]) => void;
}

const FAQS = [
  {
    q: "How does flowOne support enterprise financial decision-making?",
    a: "flowOne brings together receivables, payables, inventory context, GST exceptions, and bank statement matching so leaders can inspect what is affected before approving next actions.",
  },
  {
    q: "Can flowOne work alongside existing ERP systems?",
    a: "Yes. flowOne complements supported ERP and accounting setups including SAP, Tally, and Zoho without replacing your core ledger.",
  },
  {
    q: "Which financial workflows are supported?",
    a: "Customer-to-Cash, Credit Management, Collections, Procure-to-Pay, Accounts Payable, Cash & Banking, Bank Reconciliation, GST & Compliance, Inventory Intelligence, and Financial Close.",
  },
  {
    q: "How does flowOne use AI-assisted intelligence?",
    a: "AI Finance Copilot, AI Credit Analyst, Collections Agent, Procurement Assistant, Document Intelligence, and predictive insights help surface exceptions while human teams retain approval authority.",
  },
  {
    q: "How are approvals and governance supported?",
    a: "Through configurable Dynamic Forms, workflow routing, multi-step approvals, task management, and structured audit context.",
  },
  {
    q: "How does bank statement reconciliation work?",
    a: "Bank statements received via Email or WhatsApp Business undergo AI-assisted matching, with unmatched entries routed for controller review.",
  },
  {
    q: "Can an enterprise begin with selected workflows?",
    a: "Yes. You can begin with the financial challenges that matter most today and expand progressively.",
  },
  {
    q: "How are implementation requirements and pricing evaluated?",
    a: "Through requirement discovery covering entities, transaction volumes, integrations, and selected modules. Contact our team to discuss your setup.",
  },
];

export function EntESystemsPrioritiesAndBottom({
  onDemo,
  scenario,
  priorities,
  onPrioritiesChange,
}: BottomProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* EXISTING BUSINESS SYSTEMS */}
      <section className="ente-section ente-section--porcelain">
        <div className="ente-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Systems Context</span>
            <h2 className="ente-display ente-h2">
              Intelligence starts with the information your business already has.
            </h2>
          </div>
          <EnterpriseIntegrationExhibit />
        </div>
      </section>

      {/* CONNECTED COLLABORATION & EVALUATION */}
      <section className="ente-section">
        <div className="ente-wrap">
          <div className="ente-split">
            <div>
              <span className="ent-mono-label">Connected Collaboration</span>
              <h2 className="ente-display ente-h2">
                Keep financial review connected to the people involved.
              </h2>
              <p className="ente-lead">
                flowOne Connect, Communication Hub, and Collaboration Hub link shared documents,
                customer and supplier conversations, and review tasks to financial records.
              </p>
            </div>

            <div className="ent-exhibit--porcelain">
              <span className="ent-mono-label">Enterprise Evaluation &amp; Security</span>
              <h3 className="ente-display" style={{ fontSize: "2.15rem", margin: "0.35rem 0 0.75rem" }}>
                Evaluate the platform around your business requirements.
              </h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.6, color: "#374151" }}>
                Review financial workflows, ERP integration requirements, workflow governance,
                identity &amp; access management, audit context, and implementation planning with our
                team.
              </p>
              <button type="button" className="ente-btn-secondary" onClick={onDemo}>
                Request evaluation discussion →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* YOUR STARTING POINT */}
      <section className="ente-section ente-section--porcelain">
        <div className="ente-wrap">
          <EnterprisePrioritySelector onPrioritiesChange={onPrioritiesChange} />
        </div>
      </section>

      {/* FAQ */}
      <section className="ente-section">
        <div className="ente-wrap">
          <span className="ent-mono-label">Decision Theatre FAQ</span>
          <h2 className="ente-display ente-h2">Frequently asked questions.</h2>
          <div className="ente-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="ente-faq-item">
                  <button
                    type="button"
                    className="ente-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`ente-faq-panel ${isOpen ? "ente-faq-panel--open" : ""}`}>
                    <div className="ente-faq-inner">
                      <p className="ente-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION SECTION */}
      <section className="ente-closing">
        <div className="ente-wrap">
          <div style={{ maxWidth: "780px" }}>
            <span className="ent-mono-label">Executive Summary</span>
            <h2 className="ente-display ente-h2">
              Your enterprise. Your priorities. A more connected view.
            </h2>
            <p className="ente-lead">
              Active scenario: <strong>{scenario.label}</strong>
              {priorities.length > 0 ? ` · Selected priorities: ${priorities.join(", ")}` : ""}.
            </p>
            <div className="ente-cta-row">
              <button type="button" className="ente-btn-primary" onClick={onDemo}>
                Discuss your enterprise requirements →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="ente-btn-secondary"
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
