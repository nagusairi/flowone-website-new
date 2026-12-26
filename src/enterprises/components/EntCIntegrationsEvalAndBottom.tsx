import { useState } from "react";
import { EnterpriseIntegrationExhibit } from "../../components/enterprise-visuals/EnterpriseExhibits";
import { EnterpriseAtlasHeroDiagram } from "../../components/enterprise-visuals/EnterpriseAtlasDiagrams";

interface BottomProps {
  onDemo: () => void;
}

const STAKEHOLDERS = [
  { group: "Finance & Controllers", tool: "Accounting Hub & Close Schedules" },
  { group: "Credit & Collections", tool: "flowOne Connect (Email & WhatsApp)" },
  { group: "Procurement & Operations", tool: "PO, GRN & Vendor Exception Tasks" },
  { group: "Customers & Suppliers", tool: "Portals, Documents & Statement Intake" },
];

const EVALUATION_ITEMS = [
  "Business requirements & entity structure",
  "Existing system landscape (Tally, Zoho, SAP)",
  "Financial workflows & approval governance",
  "Integration, security & implementation planning",
];

const STARTING_POINTS = [
  "Receivables and collections",
  "GST and reconciliation",
  "Procurement and payables",
  "Inventory intelligence",
  "Financial controls",
  "AI-assisted insights",
];

const FAQS = [
  {
    q: "How does flowOne work alongside existing ERP and accounting systems?",
    a: "flowOne extends Tally, Zoho, and SAP setups by connecting upstream approvals, collections, document intelligence, and exception workflows without replacing your core ledger.",
  },
  {
    q: "Which enterprise finance workflows are supported?",
    a: "Customer-to-Cash, Credit & Collections, Procure-to-Pay, Accounts Payable, Cash & Banking, Bank Reconciliation, GST & Compliance, Inventory Intelligence, and Financial Close.",
  },
  {
    q: "How does flowOne support financial governance?",
    a: "Through configurable approvals, dynamic forms, task management, master data alignment, and structured audit context.",
  },
  {
    q: "How does AI-assisted intelligence work?",
    a: "AI Finance Copilot, Document Intelligence, and AI-assisted reconciliation highlight exceptions and summarise priorities while human teams retain approval authority.",
  },
  {
    q: "Which integrations are supported?",
    a: "Confirmed integrations include Tally, Zoho, SAP, PayG, Email, and WhatsApp Business. Specific synchronization scope is validated during assessment.",
  },
  {
    q: "How are bank statement reconciliations handled?",
    a: "Bank statements received via Email or WhatsApp Business undergo AI-assisted matching, with unmatched transactions routed for controller review.",
  },
  {
    q: "How are implementation requirements and pricing determined?",
    a: "Scope and pricing are shaped by active modules, entity structure, transaction volumes, and integration requirements. Contact our team to discuss your setup.",
  },
];

export function EntCIntegrationsEvalAndBottom({ onDemo }: BottomProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* ENTERPRISE INTEGRATIONS */}
      <section className="entc-section entc-section--porcelain">
        <div className="entc-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Entry Corridors</span>
            <h2 className="entc-display entc-h2">Bring existing systems into the connected picture.</h2>
          </div>
          <EnterpriseIntegrationExhibit />
        </div>
      </section>

      {/* COLLABORATION ACROSS BUSINESS DOMAINS */}
      <section className="entc-section">
        <div className="entc-wrap">
          <div className="entc-split">
            <div>
              <span className="ent-mono-label">Stakeholder Atlas</span>
              <h2 className="entc-display entc-h2">Connect the people behind every business process.</h2>
              <p className="entc-lead" style={{ marginBottom: 0 }}>
                flowOne Connect and Communication Hub keep notes, shared documents, messages, and
                contextual tasks linked to underlying financial records.
              </p>
            </div>
            <div className="ent-exhibit">
              <div className="ent-table-wrap">
                <table className="ent-table">
                  <tbody>
                    {STAKEHOLDERS.map((s) => (
                      <tr key={s.group}>
                        <td style={{ fontWeight: 700 }}>{s.group}</td>
                        <td>{s.tool}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENTERPRISE EVALUATION & IMPLEMENTATION */}
      <section className="entc-section entc-section--ice">
        <div className="entc-wrap">
          <div className="entc-split">
            <div>
              <span className="ent-mono-label">Assessment Map</span>
              <h2 className="entc-display entc-h2">Clarity before enterprise-wide adoption.</h2>
              <ul style={{ margin: "0 0 1.5rem", paddingLeft: "1.2rem", lineHeight: 1.85, color: "#1F2937" }}>
                {EVALUATION_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button type="button" className="entc-btn-secondary" onClick={onDemo}>
                Discuss assessment requirements →
              </button>
            </div>

            <div className="ent-exhibit--porcelain">
              <span className="ent-mono-label">Progressive Adoption</span>
              <h3 className="entc-display" style={{ fontSize: "2.4rem", margin: "0.4rem 0 0.75rem" }}>
                Start with your priorities. Connect progressively.
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
                {STARTING_POINTS.map((sp) => (
                  <span key={sp} className="ent-tag">
                    {sp}
                  </span>
                ))}
              </div>
              <a href="/pricing/" className="entc-btn-primary">
                Explore pricing →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="entc-section">
        <div className="entc-wrap">
          <span className="ent-mono-label">Enterprise Q&amp;A</span>
          <h2 className="entc-display entc-h2">Frequently asked questions.</h2>
          <div className="entc-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="entc-faq-item">
                  <button
                    type="button"
                    className="entc-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`entc-faq-panel ${isOpen ? "entc-faq-panel--open" : ""}`}>
                    <div className="entc-faq-inner">
                      <p className="entc-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION */}
      <section className="entc-closing">
        <div className="entc-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Unified Enterprise Atlas</span>
            <h2 className="entc-display entc-h2">One enterprise. A more connected perspective.</h2>
            <div className="entc-cta-row" style={{ marginBottom: 0 }}>
              <button type="button" className="entc-btn-primary" onClick={onDemo}>
                Discuss your enterprise requirements →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="entc-btn-secondary"
              >
                WhatsApp our team
              </a>
            </div>
          </div>

          <EnterpriseAtlasHeroDiagram />
        </div>
      </section>
    </>
  );
}
