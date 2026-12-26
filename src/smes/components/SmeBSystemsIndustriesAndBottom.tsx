import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  BusinessCurrentHeroDiagram,
  SmeIntegrationDiagram,
} from "../../components/sme-visuals/SmeDiagrams";
import { SmeFinancialClosePanel } from "../../components/sme-visuals/SmeDashboards";
import { SME_INTEGRATIONS } from "../../data/illustrative-sme-data/smeDataset";

interface BottomProps {
  onDemo: () => void;
}

const INDUSTRIES = [
  {
    id: "manufacturing",
    label: "Manufacturing",
    detail: "Procurement, stock visibility, supplier transactions, receivables and financial controls.",
    href: "/industries/manufacturing/",
  },
  {
    id: "wholesale",
    label: "Wholesale & Distribution",
    detail: "Customer credit, dealer receivables, collections, inventory and financial coordination.",
    href: "/industries/wholesale-distribution/",
  },
  {
    id: "trading",
    label: "Trading",
    detail: "Customer and supplier transactions, GST workflows, inventory and working capital visibility.",
    href: "/industries/trading/",
  },
  {
    id: "services",
    label: "B2B Services",
    detail: "Receivables, expenses, customer communication and cash visibility.",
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
    a: "Yes. flowOne works alongside Tally as well as supported Zoho and SAP setups. Specific synchronization scope, edition compatibility, and data-transfer details are confirmed for your environment.",
  },
  {
    q: "How does flowOne support receivables and collections?",
    a: "Track invoice ageing, monitor customer credit exposure, coordinate WhatsApp Business and Email follow-ups, and reconcile recorded receipts back to open receivables.",
  },
  {
    q: "How does flowOne support GST reconciliation?",
    a: "Compare accounting purchase records against GSTR-2B, surface missing or mismatched supplier bills, and coordinate vendor follow-ups before filing.",
  },
  {
    q: "How does AI-assisted bank reconciliation work?",
    a: "Bank statements received via Email (PDF) or WhatsApp Business are matched against invoices and supplier bills using AI-assisted matching, with unresolved items routed for controller review.",
  },
  {
    q: "Can financial and inventory workflows be connected?",
    a: "Yes. Where relevant, flowOne links stock value, slow-moving SKUs, and reorder alerts with procurement and working capital visibility.",
  },
  {
    q: "Does flowOne support WhatsApp Business?",
    a: "Yes. flowOne Connect supports WhatsApp Business workflows including WhatsApp Coexistence (using the same number with WhatsApp Business App and API, subject to setup requirements).",
  },
  {
    q: "Can we start with selected capabilities?",
    a: "Yes. You can begin with your highest-priority bottleneck—such as receivables, GST reconciliation, or payables—and expand modularly.",
  },
  {
    q: "How is flowOne pricing determined?",
    a: "Pricing is shaped by your active workflows, transaction volumes, and integration scope. Explore the pricing page or speak with our team.",
  },
  {
    q: "Which industries are suitable for flowOne?",
    a: "Indian B2B manufacturing, wholesale, distribution, trading, and growing B2B service businesses managing credit-based sales and GST compliance.",
  },
];

export function SmeBSystemsIndustriesAndBottom({ onDemo }: BottomProps) {
  const [selectedInt, setSelectedInt] = useState(SME_INTEGRATIONS[0].id);
  const [selectedInd, setSelectedInd] = useState(INDUSTRIES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentInt = SME_INTEGRATIONS.find((i) => i.id === selectedInt) || SME_INTEGRATIONS[0];
  const currentInd = INDUSTRIES.find((i) => i.id === selectedInd) || INDUSTRIES[0];

  return (
    <>
      {/* SECTION 09: CONNECTED WITHOUT STARTING OVER */}
      <section className="smeb-section smeb-section--porcelain">
        <div className="smeb-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Integrations" title="Connected Without Starting Over" />
            <h2 className="smeb-display smeb-h2">Your existing systems. More connected workflows.</h2>
            <p className="smeb-lead" style={{ marginBottom: "1rem" }}>
              flowOne works alongside supported accounting, business and communication systems,
              helping financial and operational workflows work together.
            </p>
          </div>

          <div className="smeb-pill-bar" role="group" aria-label="SME Integrations">
            {SME_INTEGRATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === selectedInt}
                className={`smeb-pill ${item.id === selectedInt ? "smeb-pill--active" : ""}`}
                onClick={() => setSelectedInt(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="smeb-split">
            <SmeIntegrationDiagram selectedId={selectedInt} />
            <div className="sme-card">
              <span className="sme-kicker">{currentInt.role}</span>
              <h3 className="smeb-display smeb-h3">{currentInt.name}</h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.65, color: "#374151" }}>
                {currentInt.detail}
              </p>
              <a href="/integrations/" className="smeb-btn-secondary">
                Explore integrations →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BUILT FOR YOUR INDUSTRY */}
      <section className="smeb-section">
        <div className="smeb-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Industries" title="Built for Your Industry" />
            <h2 className="smeb-display smeb-h2">Different businesses. One connected ambition.</h2>
          </div>

          <div className="smeb-pill-bar" role="tablist" aria-label="Industry Showcase">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={ind.id === selectedInd}
                className={`smeb-pill ${ind.id === selectedInd ? "smeb-pill--active" : ""}`}
                onClick={() => setSelectedInd(ind.id)}
              >
                {ind.label}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "#F6F9FD",
              border: "1px solid #DCE3EC",
              borderRadius: "16px",
              padding: "clamp(1.5rem, 3vw, 2.5rem)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <span className="sme-kicker">Industry Workflow Focus</span>
              <h3 className="smeb-display smeb-h3">{currentInd.label}</h3>
              <p style={{ margin: 0, fontSize: "1.05rem", lineHeight: 1.6, color: "#374151" }}>
                {currentInd.detail}
              </p>
            </div>
            <a href={currentInd.href} className="smeb-btn-secondary">
              Explore {currentInd.label} →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINANCIAL CLOSE AND CONTROL */}
      <section className="smeb-section smeb-section--ice">
        <div className="smeb-wrap">
          <div className="smeb-split">
            <div>
              <FlowoneEyebrow badge="Month-End" title="Financial Close & Control" />
              <h2 className="smeb-display smeb-h2">Bring the month to a clearer close.</h2>
              <p className="smeb-lead">
                Connect relevant reconciliation, review, approval and reporting workflows to
                support financial close and operational control.
              </p>
            </div>
            <SmeFinancialClosePanel />
          </div>
        </div>
      </section>

      {/* SECTION 12: ADOPTION AND PRICING */}
      <section className="smeb-section">
        <div className="smeb-wrap">
          <div
            style={{
              background: "#FAFAFC",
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
              <h2 className="smeb-display smeb-h2">Start with your biggest financial bottleneck.</h2>
              <p className="smeb-lead" style={{ marginBottom: 0 }}>
                Your business priorities, transaction volumes, workflows and integration
                requirements shape your implementation. Explore the flowOne capabilities that fit
                your business today.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <a href="/pricing/" className="smeb-btn-primary">
                Explore pricing →
              </a>
              <button type="button" className="smeb-btn-secondary" onClick={onDemo}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: FOUNDER PHILOSOPHY */}
      <section className="smeb-section smeb-section--soft">
        <div className="smeb-wrap">
          <div className="smeb-split">
            <div>
              <FlowoneEyebrow badge="Philosophy" title="Founders' Perspective" />
              <h2 className="smeb-display smeb-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="smeb-lead">
                flowOne is built around practical engineering for genuine SME business challenges,
                prioritising measurable clarity and long-term customer value.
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

      {/* SECTION 14: FREQUENTLY ASKED QUESTIONS */}
      <section className="smeb-section">
        <div className="smeb-wrap">
          <FlowoneEyebrow badge="FAQ" title="SME Questions" />
          <h2 className="smeb-display smeb-h2">Frequently asked questions.</h2>
          <div className="smeb-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="smeb-faq-item">
                  <button
                    type="button"
                    className="smeb-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`smeb-faq-panel ${isOpen ? "smeb-faq-panel--open" : ""}`}>
                    <div className="smeb-faq-inner">
                      <p className="smeb-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION — ONE CONNECTED BUSINESS */}
      <section className="smeb-closing">
        <div className="smeb-wrap">
          <div className="smeb-hero-center" style={{ marginBottom: "2.5rem" }}>
            <FlowoneEyebrow badge="Get Started" title="One Connected Business" />
            <h2 className="smeb-display smeb-h2">Bring your business into one connected flow.</h2>
            <p className="smeb-lead">
              Tell us which financial and operational workflows are holding your business back.
              Let&apos;s explore how flowOne can help.
            </p>
            <div className="smeb-cta-row">
              <button type="button" className="smeb-btn-primary" onClick={onDemo}>
                Start a conversation →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="smeb-btn-secondary"
              >
                WhatsApp our team
              </a>
            </div>
          </div>

          <BusinessCurrentHeroDiagram />
        </div>
      </section>
    </>
  );
}
