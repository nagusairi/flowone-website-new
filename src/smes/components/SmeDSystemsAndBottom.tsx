import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  SmeIntegrationDiagram,
  WorkingCapitalPathwayDiagram,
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
    detail: "Connect supplier commitments, raw material inventory, and customer receivables.",
    href: "/industries/manufacturing/",
  },
  {
    id: "wholesale",
    label: "Wholesale & Distribution",
    detail: "Coordinate stock availability, dealer credit limits, and collections.",
    href: "/industries/wholesale-distribution/",
  },
  {
    id: "trading",
    label: "Trading",
    detail: "Align procurement, sales transactions, GST reconciliation, and cash visibility.",
    href: "/industries/trading/",
  },
  {
    id: "services",
    label: "B2B Services",
    detail: "Track milestone invoicing, outstanding receivables, expenses, and cash visibility.",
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
    a: "Track invoice ageing, review customer credit exposure, coordinate WhatsApp Business and Email reminders, and match recorded receipts against open invoices.",
  },
  {
    q: "How does flowOne support working capital visibility?",
    a: "By bringing receivables, payables, inventory value, and recorded cash context into one connected operational view.",
  },
  {
    q: "How does flowOne support GST reconciliation?",
    a: "Compare purchase records against GSTR-2B, highlight missing or mismatched supplier bills, and coordinate vendor follow-ups ahead of filing.",
  },
  {
    q: "How does AI-assisted bank reconciliation work?",
    a: "Bank statements received via Email (PDF) or WhatsApp Business are matched against invoices and bills using AI-assisted matching, with unresolved entries routed for controller review.",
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
    q: "Can we begin with selected capabilities?",
    a: "Yes. You can start with your highest-priority bottleneck—such as receivables, GST reconciliation, or payables—and expand modularly.",
  },
  {
    q: "How is pricing determined?",
    a: "Pricing depends on your active workflows, transaction volumes, and integration scope. Visit the pricing page or speak with our team.",
  },
];

export function SmeDSystemsAndBottom({ onDemo }: BottomProps) {
  const [selectedInt, setSelectedInt] = useState(SME_INTEGRATIONS[0].id);
  const [selectedInd, setSelectedInd] = useState(INDUSTRIES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentInt = SME_INTEGRATIONS.find((i) => i.id === selectedInt) || SME_INTEGRATIONS[0];
  const currentInd = INDUSTRIES.find((i) => i.id === selectedInd) || INDUSTRIES[0];

  return (
    <>
      {/* SECTION 09: CONNECTED WITHOUT STARTING OVER */}
      <section className="smed-section smed-section--porcelain">
        <div className="smed-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Integrations" title="Connected Without Starting Over" />
            <h2 className="smed-display smed-h2">
              Keep your existing systems. Connect the financial workflows around them.
            </h2>
          </div>

          <div className="smed-pill-bar" role="group" aria-label="SME Integrations">
            {SME_INTEGRATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === selectedInt}
                className={`smed-pill ${item.id === selectedInt ? "smed-pill--active" : ""}`}
                onClick={() => setSelectedInt(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="smed-split">
            <SmeIntegrationDiagram selectedId={selectedInt} />
            <div className="sme-card">
              <span className="sme-kicker">{currentInt.role}</span>
              <h3 className="smed-display smed-h3">{currentInt.name}</h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.65, color: "#374151" }}>
                {currentInt.detail}
              </p>
              <a href="/integrations/" className="smed-btn-secondary">
                Explore integrations →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BUILT FOR YOUR INDUSTRY */}
      <section className="smed-section">
        <div className="smed-wrap">
          <FlowoneEyebrow badge="Industries" title="Built for Your Industry" />
          <h2 className="smed-display smed-h2">
            Different businesses. Different working capital priorities.
          </h2>

          <div className="smed-pill-bar" role="tablist" aria-label="SME Industries">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={ind.id === selectedInd}
                className={`smed-pill ${ind.id === selectedInd ? "smed-pill--active" : ""}`}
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
              padding: "clamp(1.5rem, 3vw, 2.25rem)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <span className="sme-kicker">Industry Working Capital Focus</span>
              <h3 className="smed-display smed-h3">{currentInd.label}</h3>
              <p style={{ margin: 0, fontSize: "1.04rem", lineHeight: 1.6, color: "#374151" }}>
                {currentInd.detail}
              </p>
            </div>
            <a href={currentInd.href} className="smed-btn-secondary">
              Explore {currentInd.label} →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINANCIAL CLOSE AND CONTROL */}
      <section className="smed-section smed-section--ice">
        <div className="smed-wrap">
          <div className="smed-split">
            <div>
              <FlowoneEyebrow badge="Month-End" title="Financial Close & Control" />
              <h2 className="smed-display smed-h2">
                Bring financial information together with greater clarity.
              </h2>
              <p className="smed-lead">
                Review reconciliation exceptions, outstanding close items, workflow approvals, and
                reporting context in one structured sequence.
              </p>
            </div>
            <SmeFinancialClosePanel />
          </div>
        </div>
      </section>

      {/* SECTION 12: START WITH WHAT MATTERS */}
      <section className="smed-section">
        <div className="smed-wrap">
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
              <FlowoneEyebrow badge="Modular Rollout" title="Start With What Matters" />
              <h2 className="smed-display smed-h2">
                Your biggest financial bottleneck is a good place to start.
              </h2>
              <p className="smed-lead" style={{ marginBottom: 0 }}>
                Your priorities, transaction volumes, workflows and integration requirements shape
                your implementation. Discuss the capabilities relevant to your business with our
                team.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <a href="/pricing/" className="smed-btn-primary">
                Explore pricing →
              </a>
              <button type="button" className="smed-btn-secondary" onClick={onDemo}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: FOUNDER PHILOSOPHY */}
      <section className="smed-section smed-section--soft">
        <div className="smed-wrap">
          <div className="smed-split">
            <div>
              <FlowoneEyebrow badge="Philosophy" title="Founders' Perspective" />
              <h2 className="smed-display smed-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="smed-lead">
                flowOne is built around practical engineering for real working capital and
                operational challenges—prioritising long-term customer value.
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
      <section className="smed-section">
        <div className="smed-wrap">
          <FlowoneEyebrow badge="FAQ" title="Frequently Asked Questions" />
          <h2 className="smed-display smed-h2">Questions about working capital & flowOne.</h2>
          <div className="smed-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="smed-faq-item">
                  <button
                    type="button"
                    className="smed-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`smed-faq-panel ${isOpen ? "smed-faq-panel--open" : ""}`}>
                    <div className="smed-faq-inner">
                      <p className="smed-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CHAPTER: RETURN TO THE CONNECTED BUSINESS */}
      <section className="smed-closing">
        <div className="smed-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Get Started" title="Return to the Connected Business" />
            <h2 className="smed-display smed-h2">Bring your business into one connected flow.</h2>
            <p className="smed-lead">
              Tell us which financial and operational workflows are creating the most complexity for
              your business. Let&apos;s explore how flowOne can help.
            </p>
            <div className="smed-cta-row" style={{ marginBottom: 0 }}>
              <button type="button" className="smed-btn-primary" onClick={onDemo}>
                Start a conversation →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="smed-btn-secondary"
              >
                WhatsApp our team
              </a>
            </div>
          </div>
          <WorkingCapitalPathwayDiagram />
        </div>
      </section>
    </>
  );
}
