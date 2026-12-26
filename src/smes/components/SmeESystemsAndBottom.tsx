import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { SmeIntegrationDiagram } from "../../components/sme-visuals/SmeDiagrams";
import { SmeFinancialClosePanel } from "../../components/sme-visuals/SmeDashboards";
import { SME_INTEGRATIONS } from "../../data/illustrative-sme-data/smeDataset";

interface BottomProps {
  onDemo: () => void;
  selectedInterests: string[];
}

const INDUSTRIES = [
  {
    id: "manufacturing",
    label: "Manufacturing",
    summary: "Procurement, inventory, suppliers, receivables and financial controls.",
    href: "/industries/manufacturing/",
  },
  {
    id: "wholesale",
    label: "Wholesale & Distribution",
    summary: "Dealer credit, collections, inventory and working capital visibility.",
    href: "/industries/wholesale-distribution/",
  },
  {
    id: "trading",
    label: "Trading",
    summary: "Sales, purchasing, GST, receivables and payables.",
    href: "/industries/trading/",
  },
  {
    id: "services",
    label: "B2B Services",
    summary: "Invoices, customer collections, expenses and cash visibility.",
    href: "/industries/b2b-services/",
  },
];

const FAQS = [
  {
    q: "What is flowOne for SMEs?",
    a: "flowOne is an AI-powered Unified Finance Operations Platform that connects receivables, cash flow, procurement, inventory visibility, GST reconciliation, and communication workflows alongside your existing accounting systems.",
  },
  {
    q: "Does flowOne work alongside Tally?",
    a: "Yes. flowOne works alongside Tally as well as supported Zoho and SAP setups. Specific synchronization scope, edition compatibility, and data-transfer rules are confirmed during setup.",
  },
  {
    q: "How does flowOne support receivables and collections?",
    a: "Track invoice ageing, review customer credit exposure, coordinate WhatsApp Business and Email follow-ups, and reconcile recorded receipts against open invoices.",
  },
  {
    q: "Can flowOne support working capital visibility?",
    a: "Yes. By bringing receivables, payables, inventory value, and recorded cash context into one connected workspace.",
  },
  {
    q: "How does GST reconciliation work?",
    a: "flowOne compares purchase records against GSTR-2B, highlights missing or mismatched supplier bills, and helps coordinate vendor follow-ups ahead of filing.",
  },
  {
    q: "How does AI-assisted bank reconciliation work?",
    a: "Bank statements received via Email (PDF) or WhatsApp Business are matched against open invoices and bills using AI-assisted matching, with unresolved entries routed for controller review.",
  },
  {
    q: "Can inventory and financial workflows be connected?",
    a: "Yes. Where relevant, flowOne connects stock value, slow-moving SKUs, and reorder alerts with procurement and working capital visibility.",
  },
  {
    q: "Does flowOne support WhatsApp Business?",
    a: "Yes. flowOne Connect supports WhatsApp Business workflows including WhatsApp Coexistence (using the same business number with both the Business App and API, subject to setup requirements).",
  },
  {
    q: "Can we start with selected capabilities?",
    a: "Yes. You can begin with selected workflows such as collections, GST reconciliation, or payables and expand modularly.",
  },
  {
    q: "How is pricing determined?",
    a: "Pricing depends on your active workflows, transaction volumes, and integration scope. Visit the pricing page or speak with our team.",
  },
];

export function SmeESystemsAndBottom({ onDemo, selectedInterests }: BottomProps) {
  const [selectedInt, setSelectedInt] = useState(SME_INTEGRATIONS[0].id);
  const [selectedInd, setSelectedInd] = useState(INDUSTRIES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentInt = SME_INTEGRATIONS.find((i) => i.id === selectedInt) || SME_INTEGRATIONS[0];
  const currentInd = INDUSTRIES.find((i) => i.id === selectedInd) || INDUSTRIES[0];

  return (
    <>
      {/* SECTION 11: INTEGRATION EXPLORER */}
      <section className="smee-section">
        <div className="smee-wrap">
          <FlowoneEyebrow badge="Integrations" title="Integration Explorer" />
          <h2 className="smee-display smee-h2">Keep the systems that work for you.</h2>

          <div className="smee-pill-bar" role="group" aria-label="SME Integrations">
            {SME_INTEGRATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === selectedInt}
                className={`smee-pill ${item.id === selectedInt ? "smee-pill--active" : ""}`}
                onClick={() => setSelectedInt(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="smee-split">
            <SmeIntegrationDiagram selectedId={selectedInt} />
            <div className="sme-card" style={{ background: "#F6F9FD" }}>
              <span className="sme-kicker">{currentInt.role}</span>
              <h3 className="smee-display smee-h3">{currentInt.name}</h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.65, color: "#374151" }}>
                {currentInt.detail}
              </p>
              <a href="/integrations/" className="smee-btn-secondary">
                Explore integrations →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: BUILT FOR YOUR INDUSTRY */}
      <section className="smee-section smee-section--porcelain">
        <div className="smee-wrap">
          <FlowoneEyebrow badge="Industries" title="Industry Workspace" />
          <h2 className="smee-display smee-h2">Explore how flowOne fits your business.</h2>

          <div className="smee-pill-bar" role="tablist" aria-label="SME Industries">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={ind.id === selectedInd}
                className={`smee-pill ${ind.id === selectedInd ? "smee-pill--active" : ""}`}
                onClick={() => setSelectedInd(ind.id)}
              >
                {ind.label}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #DCE3EC",
              borderRadius: "16px",
              padding: "2rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <span className="sme-kicker">Industry Focus</span>
              <h3 className="smee-display smee-h3">{currentInd.label}</h3>
              <p style={{ margin: 0, fontSize: "1.04rem", lineHeight: 1.6, color: "#374151" }}>
                {currentInd.summary}
              </p>
            </div>
            <a href={currentInd.href} className="smee-btn-secondary">
              Explore {currentInd.label} →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 13: FINANCIAL CLOSE AND CONTROLS */}
      <section className="smee-section">
        <div className="smee-wrap">
          <div className="smee-split">
            <div>
              <FlowoneEyebrow badge="Month-End" title="Financial Close & Controls" />
              <h2 className="smee-display smee-h2">Bring financial review into focus.</h2>
              <p className="smee-lead">
                Track unresolved review items, GSTR-2B exceptions, and bank statement matching
                statuses in one structured checklist.
              </p>
            </div>
            <SmeFinancialClosePanel />
          </div>
        </div>
      </section>

      {/* SECTION 14: MODULAR ADOPTION AND PRICING */}
      <section className="smee-section smee-section--ice">
        <div className="smee-wrap">
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #DCE3EC",
              borderRadius: "18px",
              padding: "clamp(2rem, 4vw, 3.25rem)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "2rem",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <FlowoneEyebrow badge="Modular Rollout" title="Adoption & Pricing" />
              <h2 className="smee-display smee-h2">Start with the workflows that matter most.</h2>
              <p className="smee-lead" style={{ marginBottom: selectedInterests.length ? "1rem" : 0 }}>
                Your business priorities, transaction volumes, workflows and integration
                requirements shape your implementation.
              </p>
              {selectedInterests.length > 0 && (
                <div style={{ fontSize: "0.92rem", color: "#185FA5", fontWeight: 600 }}>
                  Selected focus areas: {selectedInterests.join(" · ")}
                </div>
              )}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <a href="/pricing/" className="smee-btn-primary">
                Explore pricing →
              </a>
              <button type="button" className="smee-btn-secondary" onClick={onDemo}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: FOUNDER PHILOSOPHY */}
      <section className="smee-section smee-section--soft">
        <div className="smee-wrap">
          <div className="smee-split">
            <div>
              <FlowoneEyebrow badge="Philosophy" title="Founders' Perspective" />
              <h2 className="smee-display smee-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="smee-lead">
                flowOne is built around practical engineering for real SME operational bottlenecks—
                delivering clarity and long-term customer value.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1rem" }}>
              <img
                src="/assets/founder-man.jpg"
                alt="flowOne Co-founder"
                style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "14px", border: "1px solid #DCE3EC" }}
              />
              <img
                src="/assets/founder-woman.jpg"
                alt="flowOne Co-founder"
                style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "14px", border: "1px solid #DCE3EC" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16: FREQUENTLY ASKED QUESTIONS */}
      <section className="smee-section">
        <div className="smee-wrap">
          <FlowoneEyebrow badge="FAQ" title="Frequently Asked Questions" />
          <h2 className="smee-display smee-h2">Questions about the SME Financial OS.</h2>
          <div className="smee-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="smee-faq-item">
                  <button
                    type="button"
                    className="smee-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`smee-faq-panel ${isOpen ? "smee-faq-panel--open" : ""}`}>
                    <div className="smee-faq-inner">
                      <p className="smee-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION EXPERIENCE */}
      <section className="smee-closing">
        <div className="smee-wrap">
          <div style={{ maxWidth: "720px" }}>
            <FlowoneEyebrow badge="Get Started" title="Explore Together" />
            <h2 className="smee-display smee-h2">
              Let&apos;s explore what connected finance could do for your business.
            </h2>
            <p className="smee-lead">
              Share the financial and operational workflows you want to improve. Let&apos;s identify
              a relevant starting point together.
            </p>
            <div className="smee-cta-row" style={{ marginBottom: 0 }}>
              <button type="button" className="smee-btn-primary" onClick={onDemo}>
                Start a conversation →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="smee-btn-secondary"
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
