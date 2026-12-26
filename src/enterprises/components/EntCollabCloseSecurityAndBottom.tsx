import { useState } from "react";
import { EnterpriseCloseAndGstLedgers } from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";

interface BottomProps {
  onDemo: () => void;
}

const RESPONSIBILITY_MATRIX = [
  { fn: "Finance & Controllers", artifact: "Reconciliation Schedules & Close", channel: "Accounting Hub + Collaboration Hub" },
  { fn: "Credit & Collections", artifact: "Overdue Ageing & Credit Holds", channel: "flowOne Connect (Email & WhatsApp)" },
  { fn: "Procurement", artifact: "PO Variances & Vendor Holds", channel: "Communication Hub + Tasks" },
  { fn: "Operations & Warehouse", artifact: "GRN & Slow-Moving Stock", channel: "Inventory & Approval Context" },
  { fn: "Customers & Suppliers", artifact: "Invoices, Remittances & GSTR-2B", channel: "Portals, Email & WhatsApp Business" },
];

const SECURITY_TOPICS = [
  {
    title: "Identity & Access Management",
    desc: "Role-scoped access aligned to enterprise review responsibilities.",
  },
  {
    title: "Audit Framework",
    desc: "Structured transaction, document, and approval context across review workflows.",
  },
  {
    title: "Workflow Governance",
    desc: "Configurable multi-step routing and exception escalation before financial posting.",
  },
  {
    title: "Integration & Configuration Assessment",
    desc: "Joint evaluation of ERP interfaces, subsidiary structures, and data scope.",
  },
];

const IMPLEMENTATION_STEPS = [
  { step: "01", title: "Business Requirement Discovery", detail: "Align on entities, bottlenecks, and governance priorities." },
  { step: "02", title: "Workflow & Integration Assessment", detail: "Evaluate ERP, Tally, Zoho, SAP, and communication channels." },
  { step: "03", title: "Configuration Planning", detail: "Define approval matrices, exception rules, and rollout scope." },
  { step: "04", title: "Validation & Adoption", detail: "Verify workflows with finance controllers and operational teams." },
];

const ENTERPRISE_FAQS = [
  {
    q: "How does flowOne work alongside an existing ERP?",
    a: "flowOne extends supported ERP and accounting systems such as SAP, Tally, and Zoho by connecting upstream approvals, collections, document intelligence, and exception reviews without replacing your core ledger.",
  },
  {
    q: "Which enterprise finance workflows does flowOne support?",
    a: "flowOne covers Customer-to-Cash, Credit Management, Collections, Procure-to-Pay, Accounts Payable, Cash & Banking, Bank Reconciliation, GST & Compliance, Inventory Intelligence, and Financial Close workflows.",
  },
  {
    q: "What integration options are available?",
    a: "Supported integrations include Tally, Zoho, SAP, PayG, Email, and WhatsApp Business. Specific synchronization modes and edition compatibility are confirmed during technical assessment.",
  },
  {
    q: "Can workflows and approvals be configured?",
    a: "Yes. Approval routing, configurable forms, and exception review queues can be structured around your internal financial controls.",
  },
  {
    q: "How does AI support finance teams?",
    a: "AI Finance Copilot, Document Intelligence, and AI-assisted reconciliation help surface exceptions, extract document fields, and summarise priorities while human teams retain approval authority.",
  },
  {
    q: "How are implementation requirements assessed?",
    a: "Through a structured discovery and integration assessment covering entity count, transaction volumes, ERP architecture, and priority workflows.",
  },
  {
    q: "How is enterprise pricing determined?",
    a: "Enterprise pricing is shaped by active modules, entity structure, transaction volumes, and integration scope. Contact our team to discuss your requirements.",
  },
];

export function EntCollabCloseSecurityAndBottom({ onDemo }: BottomProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* CHAPTER — COLLABORATION ACROSS FUNCTIONS */}
      <section className="enta-chapter enta-chapter--porcelain">
        <div className="enta-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="enta-kicker">Cross-Functional Collaboration</span>
            <h2 className="enta-display enta-h2">
              Make financial work a connected responsibility.
            </h2>
          </div>

          <div className="ent-exhibit">
            <div className="ent-exhibit-head">
              <div>
                <span className="ent-mono-label">Responsibility Matrix</span>
                <h3 className="ent-exhibit-title">
                  flowOne Connect · Communication Hub · Collaboration Hub
                </h3>
              </div>
              <span className="ent-tag">Shared Context</span>
            </div>
            <div className="ent-table-wrap">
              <table className="ent-table">
                <thead>
                  <tr>
                    <th>Function / Party</th>
                    <th>Shared Financial Artifact</th>
                    <th>Collaboration Context</th>
                  </tr>
                </thead>
                <tbody>
                  {RESPONSIBILITY_MATRIX.map((r) => (
                    <tr key={r.fn}>
                      <td style={{ fontWeight: 700 }}>{r.fn}</td>
                      <td>{r.artifact}</td>
                      <td>{r.channel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER — FINANCIAL CLOSE AND COMPLIANCE */}
      <section className="enta-chapter">
        <div className="enta-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="enta-kicker">Reporting & Compliance</span>
            <h2 className="enta-display enta-h2">
              Strengthen the foundation of financial reporting.
            </h2>
          </div>
          <EnterpriseCloseAndGstLedgers />
        </div>
      </section>

      {/* CHAPTER — SECURITY, GOVERNANCE AND TECHNOLOGY EVALUATION */}
      <section className="enta-chapter enta-chapter--porcelain">
        <div className="enta-wrap">
          <div className="enta-double-page">
            <div>
              <span className="enta-kicker">IT & Risk Evaluation</span>
              <h2 className="enta-display enta-h2">
                Security, governance & technical evaluation.
              </h2>
              <p className="enta-lead">
                Enterprise IT and risk teams can review identity, workflow governance, audit
                context, and integration requirements directly with our solution architects.
              </p>
              <button type="button" className="enta-btn-secondary" onClick={onDemo}>
                Request technical architecture review →
              </button>
            </div>

            <div className="ent-exhibit">
              <div className="ent-table-wrap">
                <table className="ent-table">
                  <thead>
                    <tr>
                      <th>Evaluation Area</th>
                      <th>Scope</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SECURITY_TOPICS.map((s) => (
                      <tr key={s.title}>
                        <td style={{ fontWeight: 700 }}>{s.title}</td>
                        <td>{s.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER — ENTERPRISE IMPLEMENTATION */}
      <section id="implementation" className="enta-chapter">
        <div className="enta-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="enta-kicker">Engagement Framework</span>
            <h2 className="enta-display enta-h2">A transformation shaped around your business.</h2>
            <p className="enta-lead" style={{ marginBottom: 0 }}>
              Proposed engagement framework subject to joint discovery and approval by your
              implementation team.
            </p>
          </div>

          <div className="ent-exhibit">
            <div className="ent-table-wrap">
              <table className="ent-table">
                <thead>
                  <tr>
                    <th>Phase</th>
                    <th>Focus</th>
                    <th>Objective</th>
                  </tr>
                </thead>
                <tbody>
                  {IMPLEMENTATION_STEPS.map((st) => (
                    <tr key={st.step}>
                      <td style={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 700 }}>{st.step}</td>
                      <td style={{ fontWeight: 700 }}>{st.title}</td>
                      <td>{st.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="enta-chapter enta-chapter--porcelain">
        <div className="enta-wrap">
          <span className="enta-kicker">Executive Q&amp;A</span>
          <h2 className="enta-display enta-h2">Frequently asked questions.</h2>
          <div className="enta-faq-list">
            {ENTERPRISE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="enta-faq-item">
                  <button
                    type="button"
                    className="enta-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`enta-faq-panel ${isOpen ? "enta-faq-panel--open" : ""}`}>
                    <div className="enta-faq-inner">
                      <p className="enta-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL EXECUTIVE STATEMENT */}
      <section className="enta-closing">
        <div className="enta-wrap">
          <div style={{ maxWidth: "780px" }}>
            <span className="enta-kicker">Closing Statement</span>
            <h2 className="enta-display enta-h2">
              Greater visibility. Stronger control. More informed decisions.
            </h2>
            <div className="enta-cta-row" style={{ marginTop: "1.75rem" }}>
              <button type="button" className="enta-btn-primary" onClick={onDemo}>
                Discuss your enterprise requirements →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="enta-btn-secondary"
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
