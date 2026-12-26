import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";
import {
  CreditManagementDashboard,
  InventoryIntelligenceDashboard,
  ProcurementPayablesDashboard,
  ReceivablesCollectionsDashboard,
} from "../../components/startup-visuals/StartupDashboards";

interface BottomProps {
  onDemo: () => void;
}

const AUDIENCES = [
  {
    id: "b2b",
    title: "B2B product and service startups",
    focus: "Focus on receivables, collections, expenses and financial visibility.",
    href: "/solutions/customer-to-cash/",
    visual: <ReceivablesCollectionsDashboard />,
  },
  {
    id: "trading",
    title: "Trading and distribution startups",
    focus: "Focus on credit, procurement, collections and inventory.",
    href: "/solutions/credit-management/",
    visual: <CreditManagementDashboard />,
  },
  {
    id: "manufacturing",
    title: "Emerging manufacturing businesses",
    focus: "Focus on supplier workflows, stock visibility and connected finance.",
    href: "/solutions/inventory-intelligence/",
    visual: <InventoryIntelligenceDashboard />,
  },
  {
    id: "finance-teams",
    title: "Growing finance teams",
    focus: "Focus on reconciliation, approvals, financial controls and predictive insights.",
    href: "/solutions/financial-close/",
    visual: <ProcurementPayablesDashboard />,
  },
];

const FAQS = [
  {
    q: "What is flowOne for startups?",
    a: "flowOne is an AI-powered Unified Finance Operations Platform that helps growing startups connect receivables, payables, expense management, GST workflows, document intelligence, and financial visibility in one place.",
  },
  {
    q: "Is flowOne suitable for a small finance team?",
    a: "Yes. Startups often begin with lean teams or founder-led finance operations. flowOne helps reduce manual follow-ups and scattered spreadsheets while keeping human review and approval in your hands.",
  },
  {
    q: "Does flowOne work alongside Tally?",
    a: "Yes. flowOne works alongside supported accounting systems including Tally, Zoho, and SAP, connecting operational workflows and review queues without requiring you to replace your accounting core.",
  },
  {
    q: "Can we start with selected financial workflows?",
    a: "Yes. You can begin with the workflows your business needs most today—such as invoicing, collections, or GST reconciliation—and expand to additional capabilities as complexity increases.",
  },
  {
    q: "How does flowOne support GST compliance?",
    a: "flowOne helps teams compare purchase records against GSTR-2B, highlight exceptions or missing supplier filings, and coordinate follow-ups before return preparation.",
  },
  {
    q: "How does AI assist startup finance operations?",
    a: "flowOne uses Document Intelligence to extract structured data from bills and invoices, AI-assisted reconciliation for bank statements received via Email or WhatsApp, and Finance Copilot insights to surface items needing human review.",
  },
  {
    q: "Can flowOne support growing operational complexity?",
    a: "Yes. As order volumes, supplier networks, inventory, and approval layers expand, you can introduce credit controls, procurement workflows, financial close checks, and forecasting.",
  },
  {
    q: "How is pricing determined?",
    a: "Implementation scope and pricing depend on your active workflows, transaction volumes, and integration requirements. Speak with our team or visit the pricing page to explore what fits your setup.",
  },
];

export function BeyondBottomSections({ onDemo }: BottomProps) {
  const [selectedAudience, setSelectedAudience] = useState(AUDIENCES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const activeAudience = AUDIENCES.find((a) => a.id === selectedAudience) || AUDIENCES[0];

  return (
    <>
      {/* SECTION 09: DIFFERENT STARTUP JOURNEYS */}
      <section className="sf-section sf-section--porcelain">
        <div className="sf-container">
          <div className="sf-reading">
            <FlowoneEyebrow badge="Who We Serve" title="Different Startup Journeys" />
            <h2 className="sf-display sf-h2">Different businesses. Different starting points.</h2>
          </div>

          <div className="sf-audience-row">
            <div>
              {AUDIENCES.map((aud) => (
                <button
                  key={aud.id}
                  type="button"
                  aria-pressed={aud.id === selectedAudience}
                  className={`sf-audience-item ${
                    aud.id === selectedAudience ? "sf-audience-item--active" : ""
                  }`}
                  onClick={() => setSelectedAudience(aud.id)}
                >
                  <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#101828" }}>
                    {aud.title}
                  </div>
                  <div style={{ fontSize: "0.95rem", color: "#4B5563", marginTop: "0.3rem" }}>
                    {aud.focus}
                  </div>
                </button>
              ))}
              <div style={{ marginTop: "1.25rem" }}>
                <a href={activeAudience.href} className="sf-btn-secondary">
                  Explore {activeAudience.title} →
                </a>
              </div>
            </div>
            <div>{activeAudience.visual}</div>
          </div>
        </div>
      </section>

      {/* SECTION 10: START WITH WHAT MATTERS */}
      <section className="sf-section">
        <div className="sf-container">
          <div
            style={{
              background: "#F6F9FD",
              border: "1px solid #DCE3EC",
              borderRadius: "20px",
              padding: "clamp(2rem, 5vw, 4rem)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "2rem",
            }}
          >
            <div className="sf-reading">
              <FlowoneEyebrow badge="Modular Adoption" title="Start With What Matters" />
              <h2 className="sf-display sf-h2">
                Your business doesn&apos;t need everything on day one.
              </h2>
              <p className="sf-lead" style={{ marginBottom: 0 }}>
                Your business priorities, transaction volumes, workflows and integration
                requirements shape your implementation. Explore which flowOne capabilities are
                relevant to your business today.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem" }}>
              <a href="/pricing/" className="sf-btn-primary">
                Explore pricing →
              </a>
              <button type="button" className="sf-btn-secondary" onClick={onDemo}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: FOUNDER PHILOSOPHY */}
      <section className="sf-section sf-section--soft">
        <div className="sf-container">
          <div className="sf-split">
            <div className="sf-reading">
              <FlowoneEyebrow badge="Philosophy" title="Founders' Perspective" />
              <h2 className="sf-display sf-h2">Passionate about solving problems. Not selling plans.</h2>
              <p className="sf-lead" style={{ marginBottom: "1rem" }}>
                flowOne is built around practical engineering for real operational bottlenecks—helping
                growing teams replace disconnected follow-ups with clear, auditable workflows.
              </p>
              <p style={{ margin: 0, fontSize: "0.98rem", lineHeight: 1.65, color: "#4B5563" }}>
                We focus on measurable day-to-day clarity, modular adoption, and long-term customer
                value rather than forcing rigid software bundles before your business needs them.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "1rem",
              }}
            >
              <img
                src="/assets/founder-man.jpg"
                alt="flowOne Co-founder"
                style={{
                  width: "100%",
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                  borderRadius: "14px",
                  border: "1px solid #DCE3EC",
                }}
              />
              <img
                src="/assets/founder-woman.jpg"
                alt="flowOne Co-founder"
                style={{
                  width: "100%",
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                  borderRadius: "14px",
                  border: "1px solid #DCE3EC",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: FREQUENTLY ASKED QUESTIONS */}
      <section className="sf-section">
        <div className="sf-container">
          <div className="sf-reading">
            <FlowoneEyebrow badge="FAQ" title="Frequently Asked Questions" />
            <h2 className="sf-display sf-h2">Questions founders & finance leads ask.</h2>
          </div>

          <div className="sf-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="sf-faq-item">
                  <button
                    type="button"
                    className="sf-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.25rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`sf-faq-panel ${isOpen ? "sf-faq-panel--open" : ""}`}>
                    <div className="sf-faq-inner">
                      <p className="sf-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 13: FINAL CONVERSION — THE NEXT HORIZON */}
      <section className="sf-closing">
        <div className="sf-container">
          <div className="sf-reading">
            <FlowoneEyebrow badge="Get Started" title="The Next Horizon" />
            <h2 className="sf-display sf-h2">Your next horizon starts with clarity.</h2>
            <p className="sf-lead">
              Tell us where your business is today and which financial workflows you want to
              improve. Let&apos;s explore how flowOne can help.
            </p>
            <div className="sf-cta-row" style={{ marginBottom: 0 }}>
              <button type="button" className="sf-btn-primary" onClick={onDemo}>
                Start a conversation →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="sf-btn-secondary"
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
