import { useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { SmeIntegrationDiagram } from "../../components/sme-visuals/SmeDiagrams";
import { SmeFinancialClosePanel } from "../../components/sme-visuals/SmeDashboards";
import { SME_INTEGRATIONS } from "../../data/illustrative-sme-data/smeDataset";

interface BottomProps {
  onDemo: () => void;
}

const INDUSTRIES = [
  {
    id: "manufacturing",
    label: "Manufacturing",
    priorities: [
      "Procurement & raw material purchase orders",
      "Inventory and warehouse operations",
      "Supplier transactions & GST reconciliation",
      "Customer receivables & financial controls",
    ],
    href: "/industries/manufacturing/",
  },
  {
    id: "wholesale",
    label: "Wholesale & Distribution",
    priorities: [
      "Dealer receivables & ageing tracking",
      "Customer credit limits & exposure control",
      "Collections coordination via WhatsApp & Email",
      "Inventory visibility & cash coordination",
    ],
    href: "/industries/wholesale-distribution/",
  },
  {
    id: "trading",
    label: "Trading",
    priorities: [
      "Customer and supplier transaction matching",
      "Depot-level stock visibility",
      "Books vs GSTR-2B reconciliation workflows",
      "Receivables and payables timing",
    ],
    href: "/industries/trading/",
  },
  {
    id: "services",
    label: "B2B Services",
    priorities: [
      "Milestone invoicing and receivables",
      "Team & vendor expense management",
      "Contextual customer payment communication",
      "Working capital & cash visibility",
    ],
    href: "/industries/b2b-services/",
  },
];

const SME_FAQS = [
  {
    q: "What is flowOne for SMEs?",
    a: "flowOne is an AI-powered Unified Finance Operations Platform that helps growing Indian SMEs connect receivables, cash flow, procurement, inventory visibility, GST reconciliation, and communication workflows alongside their existing accounting systems.",
  },
  {
    q: "Can flowOne work alongside Tally?",
    a: "Yes. flowOne is designed to work alongside Tally as well as supported Zoho and SAP setups. Specific synchronization scope, edition compatibility, and data-transfer rules are confirmed based on your environment.",
  },
  {
    q: "Can flowOne help manage customer receivables?",
    a: "Yes. You can track invoice ageing, monitor customer credit exposure, coordinate WhatsApp and Email collection follow-ups, and link recorded receipts back to open invoices.",
  },
  {
    q: "How does flowOne support GST reconciliation?",
    a: "flowOne compares your accounting purchase records against GSTR-2B data, highlights missing or mismatched supplier invoices, and helps your team follow up with vendors ahead of filing.",
  },
  {
    q: "How does AI-assisted bank reconciliation work?",
    a: "Bank statements received via Email (PDF) or WhatsApp Business are parsed and matched against open invoices and supplier bills using AI-assisted matching, with unresolved items routed for controller review.",
  },
  {
    q: "Can flowOne connect inventory and financial workflows?",
    a: "Yes. Where relevant to manufacturing, wholesale, and trading businesses, flowOne links stock value, slow-moving inventory signals, and reorder reviews with procurement and working capital visibility.",
  },
  {
    q: "Does flowOne support WhatsApp Business communication?",
    a: "Yes. flowOne Connect supports WhatsApp Business workflows including WhatsApp Coexistence—allowing you to use the same business number with both the WhatsApp Business App and API, subject to applicable setup requirements.",
  },
  {
    q: "Can we begin with selected modules?",
    a: "Yes. You can start with the operational bottleneck that matters most today—such as collections, GST reconciliation, or payables—and expand modularly over time.",
  },
  {
    q: "How is flowOne pricing determined?",
    a: "Pricing depends on your selected workflows, transaction volumes, and integration scope. Visit the pricing page or speak with our team to explore a proposal tailored to your business.",
  },
  {
    q: "Which industries are suitable for flowOne?",
    a: "flowOne is particularly suited for Indian B2B manufacturing, wholesale, distribution, trading, and growing B2B service businesses managing credit sales, GST compliance, and multi-party operations.",
  },
];

export function SmeSystemsIndustriesAndBottom({ onDemo }: BottomProps) {
  const [selectedInt, setSelectedInt] = useState(SME_INTEGRATIONS[0].id);
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentInt = SME_INTEGRATIONS.find((i) => i.id === selectedInt) || SME_INTEGRATIONS[0];
  const currentInd = INDUSTRIES.find((ind) => ind.id === selectedIndustry) || INDUSTRIES[0];

  return (
    <>
      {/* SECTION 09: BUILT AROUND YOUR EXISTING SYSTEMS */}
      <section className="sme-section">
        <div className="sme-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "1.5rem" }}>
            <FlowoneEyebrow badge="Integrations" title="Existing Systems" />
            <h2 className="sme-display sme-h2">
              Keep the systems that work for you. Connect the workflows around them.
            </h2>
          </div>

          <div className="sme-stage-bar" role="group" aria-label="Supported SME Integrations">
            {SME_INTEGRATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === selectedInt}
                className={`sme-stage-btn ${item.id === selectedInt ? "sme-stage-btn--active" : ""}`}
                onClick={() => setSelectedInt(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="sme-split">
            <SmeIntegrationDiagram selectedId={selectedInt} />
            <div className="sme-card" style={{ background: "#F6F9FD" }}>
              <span className="sme-kicker">{currentInt.role}</span>
              <h3 className="sme-display sme-h3">{currentInt.name}</h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.65, color: "#374151" }}>
                {currentInt.detail}
              </p>
              <a href="/integrations/" className="sme-btn-secondary">
                Explore integrations →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BUILT FOR INDIAN SME INDUSTRIES */}
      <section className="sme-section sme-section--porcelain">
        <div className="sme-wrap">
          <div style={{ maxWidth: "740px" }}>
            <FlowoneEyebrow badge="Industries" title="Indian SME Sectors" />
            <h2 className="sme-display sme-h2">
              Different industries. Connected financial priorities.
            </h2>
          </div>

          <div className="sme-stage-bar" role="tablist" aria-label="SME Industries">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={ind.id === selectedIndustry}
                className={`sme-stage-btn ${ind.id === selectedIndustry ? "sme-stage-btn--active" : ""}`}
                onClick={() => setSelectedIndustry(ind.id)}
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
              padding: "clamp(1.5rem, 3vw, 2.25rem)",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1.5rem",
            }}
          >
            <div>
              <span className="sme-kicker">Industry Priority Workflow</span>
              <h3 className="sme-display sme-h3">{currentInd.label}</h3>
              <ul style={{ margin: "0.75rem 0 0", paddingLeft: "1.2rem", lineHeight: 1.75, color: "#374151" }}>
                {currentInd.priorities.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <a href={currentInd.href} className="sme-btn-secondary">
              Explore {currentInd.label} →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINANCIAL CLOSE AND CONTROL */}
      <section className="sme-section">
        <div className="sme-wrap">
          <div className="sme-split">
            <div>
              <FlowoneEyebrow badge="Month-End" title="Financial Close & Control" />
              <h2 className="sme-display sme-h2">Finish the month with greater clarity.</h2>
              <p className="sme-lead">
                Bring reconciliation, financial review, approval workflows and reporting into a
                more connected environment so finance controllers can spot unresolved items early.
              </p>
            </div>
            <SmeFinancialClosePanel />
          </div>
        </div>
      </section>

      {/* SECTION 12: ADOPTION AND PRICING */}
      <section className="sme-section sme-section--ice">
        <div className="sme-wrap">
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
              <h2 className="sme-display sme-h2">Start with your biggest financial bottleneck.</h2>
              <p className="sme-lead" style={{ marginBottom: 0 }}>
                Your priorities, transaction volumes, workflows and integration requirements shape
                your implementation. Explore the flowOne capabilities that fit your business today.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <a href="/pricing/" className="sme-btn-primary">
                Explore pricing →
              </a>
              <button type="button" className="sme-btn-secondary" onClick={onDemo}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: FOUNDER PHILOSOPHY */}
      <section className="sme-section sme-section--soft">
        <div className="sme-wrap">
          <div className="sme-split">
            <div>
              <FlowoneEyebrow badge="Philosophy" title="Founders' Perspective" />
              <h2 className="sme-display sme-h2">Passionate about solving problems. Not selling plans.</h2>
              <p className="sme-lead">
                flowOne is built around practical engineering for real SME finance bottlenecks—helping
                promoters, CFOs, and controllers gain daily visibility without ripping out the
                accounting systems their teams already trust.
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
      <section className="sme-section">
        <div className="sme-wrap">
          <FlowoneEyebrow badge="FAQ" title="SME Questions" />
          <h2 className="sme-display sme-h2">Frequently asked questions.</h2>
          <div className="sme-faq-list">
            {SME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="sme-faq-item">
                  <button
                    type="button"
                    className="sme-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`sme-faq-panel ${isOpen ? "sme-faq-panel--open" : ""}`}>
                    <div className="sme-faq-inner">
                      <p className="sme-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION */}
      <section className="sme-closing">
        <div className="sme-wrap">
          <div style={{ maxWidth: "700px" }}>
            <FlowoneEyebrow badge="Get Started" title="Connected SME Operations" />
            <h2 className="sme-display sme-h2">
              Bring your business operations into one connected flow.
            </h2>
            <p className="sme-lead">
              Tell us which financial and operational workflows are creating the most complexity for
              your business. Let&apos;s explore how flowOne can help.
            </p>
            <div className="sme-cta-row">
              <button type="button" className="sme-btn-primary" onClick={onDemo}>
                Start a conversation →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="sme-btn-secondary"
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
