import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface OSBottomProps {
  selectedInterests: string[];
  onOpenDemo: () => void;
}

const INTEGRATIONS = [
  {
    name: "Tally",
    category: "Accounting System",
    desc: "Works alongside Tally so invoicing, receivables, payables, and reconciliation stay aligned with your books, subject to your setup.",
  },
  {
    name: "Zoho",
    category: "Business & Finance",
    desc: "Supports connected workflows alongside Zoho systems depending on your active modules and setup.",
  },
  {
    name: "SAP",
    category: "Enterprise ERP",
    desc: "Coexists with SAP environments for teams coordinating receivables, payables, and compliance workflows.",
  },
  {
    name: "PayG",
    category: "Payment Gateway",
    desc: "Supports payment collection workflows alongside supported payment rails.",
  },
  {
    name: "Email",
    category: "Statement & Invoice Intake",
    desc: "Receives bank statements and supplier documents via email for AI-assisted reconciliation and dispatches customer notices.",
  },
  {
    name: "WhatsApp Business",
    category: "Conversational Collections & Intake",
    desc: "Supports payment follow-ups and bank statement/document intake through verified WhatsApp Business channels.",
  },
] as const;

const FAQS = [
  {
    q: "What is flowOne for startups?",
    a: "flowOne is an AI-powered Unified Finance Operations Platform that connects finance, operations, compliance, communication, and workflows. For startups, it provides a structured foundation that grows alongside the business without forcing a full ERP replacement.",
  },
  {
    q: "Is flowOne suitable for a small finance team?",
    a: "Yes. flowOne is designed so founders, lean finance teams, and accountants can coordinate invoicing, collections, vendor bills, and reconciliation in one shared workspace with clear review states.",
  },
  {
    q: "Can flowOne work alongside Tally?",
    a: "flowOne is built to work alongside supported accounting and business systems such as Tally, Zoho, and SAP, depending on your business setup and workflow requirements.",
  },
  {
    q: "Can we start with selected finance workflows?",
    a: "Yes. You can begin with specific priorities—such as receivables, expense organisation, or GST exception review—and introduce additional capabilities as your operational complexity increases.",
  },
  {
    q: "How does flowOne support GST compliance?",
    a: "flowOne helps finance teams review Books versus GSTR-2B reconciliation, surface missing-invoice exceptions, track input tax credit information, and coordinate filing workflows in a connected environment.",
  },
  {
    q: "How does AI support startup finance operations?",
    a: "AI assists with extracting structured fields from business documents, matching Email or WhatsApp bank statement entries, and surfacing receivables or cash exceptions. Financial approvals and actions remain human-reviewed.",
  },
  {
    q: "Can flowOne support increasing business complexity?",
    a: "Yes. As transaction volumes, suppliers, warehouses, or approval layers expand, you can enable procurement controls, inventory intelligence, and multi-step governance on the same platform.",
  },
  {
    q: "How is flowOne pricing determined?",
    a: "Pricing is shaped by your finance operations, transaction volumes, active workflows, and integration requirements. Speak with our team to review your scope and relevant capabilities.",
  },
] as const;

export function OSBottomSections({ selectedInterests, onOpenDemo }: OSBottomProps) {
  const [integName, setIntegName] = useState<string>(INTEGRATIONS[0].name);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const activeInteg = INTEGRATIONS.find((i) => i.name === integName) ?? INTEGRATIONS[0];

  return (
    <>
      {/* SECTION EIGHT — CONNECTED WITHOUT STARTING OVER */}
      <section className="os-section os-bg-soft" id="os-integrations" aria-labelledby="os-integ-heading">
        <div className="os-container">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="ECOSYSTEM" title="CONNECTED WITHOUT STARTING OVER" />
            <h2 id="os-integ-heading" className="os-h2">
              Your existing systems. More connected workflows.
            </h2>
            <p className="os-lead">
              flowOne works alongside supported accounting, business and communication systems to help financial and
              operational workflows work together.
            </p>
          </div>

          <div className="os-grid-12">
            <div className="os-col-7">
              <div className="os-chip-grid" role="group" aria-label="Verified integrations">
                {INTEGRATIONS.map((integ) => (
                  <button
                    key={integ.name}
                    type="button"
                    aria-pressed={integName === integ.name}
                    onClick={() => setIntegName(integ.name)}
                    className={`os-chip-btn ${integName === integ.name ? "is-active" : ""}`}
                  >
                    {integ.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="os-col-5">
              <div className="os-card" aria-live="polite">
                <span className="os-pill is-blue" style={{ marginBottom: "0.6rem" }}>
                  {activeInteg.category}
                </span>
                <h3 className="os-h3">{activeInteg.name}</h3>
                <p className="os-body" style={{ color: "var(--os-graphite)" }}>
                  {activeInteg.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION NINE — MODULAR ADOPTION AND PRICING */}
      <section className="os-section os-bg-white" id="os-pricing" aria-labelledby="os-pricing-heading">
        <div className="os-container">
          <div className="os-grid-12" style={{ alignItems: "center" }}>
            <div className="os-col-7">
              <FlowoneEyebrow badge="ADOPTION" title="MODULAR ADOPTION & PRICING" />
              <h2 id="os-pricing-heading" className="os-h2">
                Start with what matters to your business.
              </h2>
              <p className="os-lead">
                Your business priorities, transaction volumes, workflows and integration requirements shape your
                implementation. Explore which flowOne capabilities are relevant to your business today.
              </p>
              <div className="os-actions">
                <a href="/pricing/" className="os-btn-primary">
                  <span>Explore pricing</span>
                  <span aria-hidden="true">→</span>
                </a>
                <button type="button" className="os-btn-secondary" onClick={onOpenDemo}>
                  <span>Talk to our team</span>
                </button>
              </div>
            </div>

            <div className="os-col-5">
              <div className="os-card" style={{ background: "var(--os-porcelain)" }}>
                <span className="os-mono" style={{ fontSize: "0.72rem", color: "var(--os-blue)", display: "block", marginBottom: "0.6rem" }}>
                  YOUR SELECTED FOCUS AREAS
                </span>
                {selectedInterests.length > 0 ? (
                  <div className="os-chip-grid">
                    {selectedInterests.map((item) => (
                      <span key={item} className="os-pill is-blue">
                        {item}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="os-body">Select priorities in the Solution Finder above to build your focus summary.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION TEN — FOUNDER PHILOSOPHY */}
      <section className="os-section os-bg-ice" id="os-founders" aria-labelledby="os-founders-heading">
        <div className="os-container">
          <div className="os-grid-12" style={{ alignItems: "center" }}>
            <div className="os-col-7">
              <FlowoneEyebrow badge="PHILOSOPHY" title="FOUNDER PHILOSOPHY" />
              <h2 id="os-founders-heading" className="os-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="os-lead">
                flowOne is built around practical engineering for genuine business challenges—prioritising meaningful
                customer outcomes and long-term operational value.
              </p>
            </div>
            <div className="os-col-5">
              <div className="os-card">
                <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }} aria-hidden="true">
                  <img
                    src="/assets/founder-man.jpg"
                    alt=""
                    style={{ width: 52, height: 52, borderRadius: "999px", objectFit: "cover" }}
                    loading="lazy"
                  />
                  <img
                    src="/assets/founder-woman.jpg"
                    alt=""
                    style={{ width: 52, height: 52, borderRadius: "999px", objectFit: "cover" }}
                    loading="lazy"
                  />
                </div>
                <p className="os-body" style={{ color: "var(--os-graphite)", marginBottom: "0.85rem" }}>
                  Software should connect around your business workflows rather than forcing your team into rigid plans.
                </p>
                <a href="/founders-diary/" className="os-mono" style={{ fontSize: "0.78rem", color: "var(--os-blue)", fontWeight: 600 }}>
                  Read Founder&apos;s Diary →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION ELEVEN — FREQUENTLY ASKED QUESTIONS */}
      <section className="os-section os-bg-white" id="os-faq" aria-labelledby="os-faq-heading">
        <div className="os-container">
          <div className="os-grid-12">
            <div className="os-col-5">
              <FlowoneEyebrow badge="ANSWERS" title="FREQUENTLY ASKED QUESTIONS" />
              <h2 id="os-faq-heading" className="os-h2">
                Good questions deserve clear answers.
              </h2>
              <p className="os-body">
                Have a specific setup in mind?{" "}
                <button
                  type="button"
                  onClick={onOpenDemo}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "#0528F2",
                    fontWeight: 700,
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Talk to our team ↗
                </button>
              </p>
            </div>

            <div className="os-col-7" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const panelId = `os-faq-panel-${idx}`;
                const btnId = `os-faq-btn-${idx}`;
                return (
                  <article key={item.q} className={`os-faq-item ${isOpen ? "is-open" : ""}`}>
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        id={btnId}
                        className="os-faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      >
                        <span>{item.q}</span>
                        <span className="os-faq-icon" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      aria-hidden={!isOpen}
                      className="os-faq-collapse"
                    >
                      <div className="os-faq-collapse-inner">
                        <div className="os-faq-panel">{item.a}</div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION EXPERIENCE */}
      <section className="os-section os-bg-soft" id="os-final" aria-labelledby="os-final-heading">
        <div className="os-container">
          <div className="os-card" style={{ padding: "clamp(2rem, 4.5vw, 3.5rem)" }}>
            <FlowoneEyebrow badge="CONVERGENCE" title="GET STARTED" />
            <h2 id="os-final-heading" className="os-h2">
              Ready to explore your next stage of growth?
            </h2>
            <p className="os-lead">
              Tell us which financial workflows matter most to your business. Let&apos;s explore how flowOne can help.
            </p>
            {selectedInterests.length > 0 && (
              <p className="os-mono" style={{ fontSize: "0.78rem", color: "var(--os-blue)", marginTop: "0.85rem" }}>
                Selected Solution Finder focus: {selectedInterests.join(" · ")}
              </p>
            )}
            <div className="os-actions">
              <button type="button" className="os-btn-primary" onClick={onOpenDemo}>
                <span>Start a conversation</span>
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="os-btn-secondary" onClick={onOpenDemo}>
                <span>Connect via WhatsApp / Enquiry</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
