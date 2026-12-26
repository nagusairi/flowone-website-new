import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  BusinessControlStackDiagram,
  SmeIntegrationDiagram,
} from "../../components/sme-visuals/SmeDiagrams";
import { SME_INTEGRATIONS } from "../../data/illustrative-sme-data/smeDataset";

interface BottomProps {
  onDemo: () => void;
}

const INDUSTRIES = [
  {
    id: "manufacturing",
    label: "Manufacturing",
    summary: "Procurement, suppliers, stock visibility, receivables and financial controls.",
    href: "/industries/manufacturing/",
  },
  {
    id: "wholesale",
    label: "Wholesale & Distribution",
    summary: "Dealer credit, collections, inventory and working capital coordination.",
    href: "/industries/wholesale-distribution/",
  },
  {
    id: "trading",
    label: "Trading",
    summary: "Customer and supplier transactions, GST workflows and financial visibility.",
    href: "/industries/trading/",
  },
  {
    id: "services",
    label: "B2B Services",
    summary: "Receivables, expenses, communication and cash visibility.",
    href: "/industries/b2b-services/",
  },
];

const FAQS = [
  {
    q: "What is flowOne for SMEs?",
    a: "flowOne is an AI-powered Unified Finance Operations Platform that connects receivables, cash flow, procurement, inventory visibility, GST reconciliation, and communication workflows alongside your existing accounting systems.",
  },
  {
    q: "Can flowOne work alongside Tally?",
    a: "Yes. flowOne works alongside Tally as well as supported Zoho and SAP setups. Specific synchronization scope, edition compatibility, and data-transfer rules are confirmed during implementation.",
  },
  {
    q: "How does flowOne support receivables?",
    a: "Track invoice ageing, review customer credit exposure, coordinate WhatsApp Business and Email follow-ups, and reconcile recorded receipts against open invoices.",
  },
  {
    q: "How does flowOne support GST reconciliation?",
    a: "Compare purchase records against GSTR-2B, highlight missing or mismatched supplier bills, and coordinate vendor follow-ups before filing.",
  },
  {
    q: "How does AI-assisted bank reconciliation work?",
    a: "Bank statements received via Email (PDF) or WhatsApp Business are matched against open invoices and bills using AI-assisted matching, with unresolved entries routed for controller review.",
  },
  {
    q: "Can finance and inventory workflows be connected?",
    a: "Yes. Where relevant, flowOne links stock value, slow-moving SKUs, and reorder reviews with procurement and working capital visibility.",
  },
  {
    q: "Does flowOne support WhatsApp Business?",
    a: "Yes. flowOne Connect supports WhatsApp Business workflows including WhatsApp Coexistence—using the same business number with both the WhatsApp Business App and API, subject to setup requirements.",
  },
  {
    q: "Can we begin with selected workflows?",
    a: "Yes. You can begin with selected workflows such as receivables, GST reconciliation, or payables, and expand over time.",
  },
  {
    q: "Which industries are suitable for flowOne?",
    a: "Indian B2B manufacturing, wholesale, distribution, trading, and growing B2B service businesses.",
  },
  {
    q: "How is pricing determined?",
    a: "Pricing depends on your active workflows, transaction volumes, and integration scope. Visit the pricing page or speak with our team.",
  },
];

export function SmeCSystemsAndBottom({ onDemo }: BottomProps) {
  const [selectedInt, setSelectedInt] = useState(SME_INTEGRATIONS[0].id);
  const [selectedInd, setSelectedInd] = useState(INDUSTRIES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentInt = SME_INTEGRATIONS.find((i) => i.id === selectedInt) || SME_INTEGRATIONS[0];
  const currentInd = INDUSTRIES.find((i) => i.id === selectedInd) || INDUSTRIES[0];

  return (
    <>
      {/* SECTION 10: INTEGRATION ARCHITECTURE */}
      <section className="smec-section smec-section--porcelain">
        <div className="smec-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Integrations" title="Integration Architecture" />
            <h2 className="smec-display smec-h2">
              Connect financial workflows around the systems you already use.
            </h2>
          </div>

          <div className="smec-tab-bar" role="group" aria-label="SME Integrations">
            {SME_INTEGRATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === selectedInt}
                className={`smec-tab ${item.id === selectedInt ? "smec-tab--active" : ""}`}
                onClick={() => setSelectedInt(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="smec-split">
            <SmeIntegrationDiagram selectedId={selectedInt} />
            <div className="sme-card">
              <span className="sme-kicker">{currentInt.role}</span>
              <h3 className="smec-display smec-h3">{currentInt.name}</h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.65, color: "#374151" }}>
                {currentInt.detail}
              </p>
              <a href="/integrations/" className="smec-btn-secondary">
                Explore integrations →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: INDUSTRY FOUNDATIONS */}
      <section className="smec-section">
        <div className="smec-wrap">
          <FlowoneEyebrow badge="Industries" title="Industry Foundations" />
          <h2 className="smec-display smec-h2">Different industries. Different financial priorities.</h2>

          <div className="smec-tab-bar" role="tablist" aria-label="SME Industries">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={ind.id === selectedInd}
                className={`smec-tab ${ind.id === selectedInd ? "smec-tab--active" : ""}`}
                onClick={() => setSelectedInd(ind.id)}
              >
                {ind.label}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "#FAFAFC",
              border: "1px solid #DCE3EC",
              borderRadius: "6px",
              padding: "2rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <span className="sme-kicker">Industry Foundation</span>
              <h3 className="smec-display smec-h3">{currentInd.label}</h3>
              <p style={{ margin: 0, fontSize: "1.04rem", lineHeight: 1.6, color: "#374151" }}>
                {currentInd.summary}
              </p>
            </div>
            <a href={currentInd.href} className="smec-btn-secondary">
              Explore {currentInd.label} →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 12: IMPLEMENTATION AND PRICING */}
      <section className="smec-section smec-section--porcelain">
        <div className="smec-wrap">
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #DCE3EC",
              borderRadius: "6px",
              padding: "clamp(2rem, 4vw, 3.25rem)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "2rem",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <FlowoneEyebrow badge="Modular Scope" title="Implementation & Pricing" />
              <h2 className="smec-display smec-h2">Build around the workflows that matter.</h2>
              <p className="smec-lead" style={{ marginBottom: 0 }}>
                Your business priorities, transaction volumes, workflows and integration
                requirements shape your implementation. Discuss your requirements with our team to
                explore an appropriate starting point.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <a href="/pricing/" className="smec-btn-primary">
                Explore pricing →
              </a>
              <button type="button" className="smec-btn-secondary" onClick={onDemo}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: FOUNDER PHILOSOPHY */}
      <section className="smec-section smec-section--soft">
        <div className="smec-wrap">
          <div className="smec-split">
            <div>
              <FlowoneEyebrow badge="Philosophy" title="Founders' Perspective" />
              <h2 className="smec-display smec-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="smec-lead">
                Practical engineering for genuine SME business challenges—helping finance and
                operations leaders build lasting control without unnecessary complexity.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1rem" }}>
              <img
                src="/assets/founder-man.jpg"
                alt="flowOne Co-founder"
                style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "6px", border: "1px solid #DCE3EC" }}
              />
              <img
                src="/assets/founder-woman.jpg"
                alt="flowOne Co-founder"
                style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "6px", border: "1px solid #DCE3EC" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: FREQUENTLY ASKED QUESTIONS */}
      <section className="smec-section">
        <div className="smec-wrap">
          <FlowoneEyebrow badge="FAQ" title="Frequently Asked Questions" />
          <h2 className="smec-display smec-h2">Questions SME finance teams ask.</h2>
          <div className="smec-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="smec-faq-item">
                  <button
                    type="button"
                    className="smec-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`smec-faq-panel ${isOpen ? "smec-faq-panel--open" : ""}`}>
                    <div className="smec-faq-inner">
                      <p className="smec-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL SECTION: STRUCTURE CREATES CONTROL */}
      <section className="smec-closing">
        <div className="smec-wrap">
          <div className="smec-split">
            <div>
              <FlowoneEyebrow badge="Get Started" title="Structure Creates Control" />
              <h2 className="smec-display smec-h2">
                Build your next stage of growth on stronger financial foundations.
              </h2>
              <p className="smec-lead">
                Tell us which financial and operational workflows you want to improve. Let&apos;s
                explore how flowOne can help.
              </p>
              <div className="smec-cta-row">
                <button type="button" className="smec-btn-primary" onClick={onDemo}>
                  Start a conversation →
                </button>
                <a
                  href="https://wa.me/919000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="smec-btn-secondary"
                >
                  WhatsApp our team
                </a>
              </div>
            </div>
            <BusinessControlStackDiagram assembled selectedId="governance-control" />
          </div>
        </div>
      </section>
    </>
  );
}
