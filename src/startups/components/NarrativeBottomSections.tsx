import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface NarrativeBottomProps {
  onOpenDemo: () => void;
}

const AUDIENCES = [
  {
    id: "b2b",
    title: "B2B product and service startups",
    areas: "Receivables, collections, expenses and financial visibility.",
    href: "#gn-transaction",
  },
  {
    id: "trading",
    title: "Trading and distribution startups",
    areas: "Credit management, collections, inventory and procurement.",
    href: "#gn-launch-scale",
  },
  {
    id: "manufacturing",
    title: "Emerging manufacturing businesses",
    areas: "Supplier workflows, inventory visibility and connected finance.",
    href: "#gn-foundations",
  },
  {
    id: "finance-teams",
    title: "Growing finance teams",
    areas: "Reconciliation, approvals, financial controls and predictive insights.",
    href: "#gn-intelligence",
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
    q: "Does flowOne work alongside Tally?",
    a: "flowOne is built to work alongside supported accounting and business systems such as Tally, Zoho, and SAP, depending on your business setup and workflow requirements.",
  },
  {
    q: "Can we begin with selected financial workflows?",
    a: "Yes. You can begin with specific priorities—such as receivables, expense organisation, or GST exception review—and introduce additional capabilities as your operational complexity increases.",
  },
  {
    q: "How does flowOne support GST compliance?",
    a: "flowOne helps finance teams review Books versus GSTR-2B reconciliation, surface missing-invoice exceptions, track input tax credit information, and coordinate filing workflows in a connected environment.",
  },
  {
    q: "How does AI assist startup finance operations?",
    a: "AI assists with extracting structured fields from business documents, matching Email or WhatsApp bank statement entries, and surfacing receivables or cash exceptions. Financial approvals and actions remain human-reviewed.",
  },
  {
    q: "Can flowOne support increasing operational complexity?",
    a: "Yes. As transaction volumes, suppliers, warehouses, or approval layers expand, you can enable procurement controls, inventory intelligence, and multi-step governance on the same platform.",
  },
  {
    q: "How is pricing determined?",
    a: "Pricing is shaped by your finance operations, transaction volumes, active workflows, and integration requirements. Speak with our team to review your scope and relevant capabilities.",
  },
] as const;

export function NarrativeBottomSections({ onOpenDemo }: NarrativeBottomProps) {
  const [audId, setAudId] = useState<string>(AUDIENCES[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const activeAud = AUDIENCES.find((a) => a.id === audId) ?? AUDIENCES[0];

  return (
    <>
      {/* SECTION SEVEN — DIFFERENT STARTUP JOURNEYS */}
      <section className="gn-section gn-bg-white" id="gn-audiences" aria-labelledby="gn-aud-heading">
        <div className="gn-container">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="JOURNEYS" title="DIFFERENT STARTUP JOURNEYS" />
            <h2 id="gn-aud-heading" className="gn-h2">
              Different businesses. Different starting points.
            </h2>
          </div>

          <div className="gn-story-grid">
            <div className="gn-story-steps">
              {AUDIENCES.map((aud) => (
                <button
                  key={aud.id}
                  type="button"
                  aria-pressed={audId === aud.id}
                  onClick={() => setAudId(aud.id)}
                  className={`gn-step-btn ${audId === aud.id ? "is-active" : ""}`}
                >
                  <strong style={{ display: "block", fontSize: "1rem", marginBottom: "0.2rem" }}>{aud.title}</strong>
                  <span className="gn-body" style={{ fontSize: "0.88rem" }}>{aud.areas}</span>
                </button>
              ))}
            </div>
            <div className="gn-story-sticky" style={{ position: "static" }}>
              <div className="gn-canvas-card" aria-live="polite">
                <span className="gn-mono" style={{ fontSize: "0.72rem", color: "var(--gn-blue)", display: "block", marginBottom: "0.4rem" }}>
                  AUDIENCE FOCUS
                </span>
                <h3 className="gn-h3">{activeAud.title}</h3>
                <p className="gn-lead" style={{ marginBottom: "1.25rem" }}>
                  {activeAud.areas}
                </p>
                <a href={activeAud.href} className="gn-btn-secondary">
                  <span>Explore relevant workflows →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION EIGHT — MODULAR ADOPTION AND PRICING */}
      <section className="gn-section gn-bg-porcelain" id="gn-pricing" aria-labelledby="gn-pricing-heading">
        <div className="gn-container">
          <div className="gn-story-grid" style={{ alignItems: "center" }}>
            <div style={{ gridColumn: "span 7" }}>
              <FlowoneEyebrow badge="ADOPTION" title="MODULAR ADOPTION & PRICING" />
              <h2 id="gn-pricing-heading" className="gn-h2">
                You don&apos;t need everything on day one.
              </h2>
              <p className="gn-lead">
                Your priorities, transaction volumes, workflows and integration requirements shape your implementation.
                Explore which flowOne capabilities are relevant to your business today.
              </p>
              <div className="gn-actions">
                <a href="/pricing/" className="gn-btn-primary">
                  <span>Explore pricing</span>
                  <span aria-hidden="true">→</span>
                </a>
                <button type="button" className="gn-btn-secondary" onClick={onOpenDemo}>
                  <span>Talk to our team</span>
                </button>
              </div>
            </div>
            <div style={{ gridColumn: "span 5" }}>
              <div className="gn-canvas-card">
                <span className="gn-mono" style={{ fontSize: "0.72rem", color: "var(--gn-blue)", display: "block", marginBottom: "0.5rem" }}>
                  CONNECTED EXPANSION
                </span>
                <div className="gn-kv-row">
                  <span>Starting Point</span>
                  <strong className="gn-mono">Priority Workflows</strong>
                </div>
                <div className="gn-kv-row">
                  <span>Growth Path</span>
                  <strong className="gn-mono">Added Modularly</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION NINE — FOUNDER PHILOSOPHY */}
      <section className="gn-section gn-bg-soft" id="gn-founders" aria-labelledby="gn-founders-heading">
        <div className="gn-container">
          <div className="gn-story-grid" style={{ alignItems: "center" }}>
            <div style={{ gridColumn: "span 7" }}>
              <FlowoneEyebrow badge="PHILOSOPHY" title="FOUNDER PHILOSOPHY" />
              <h2 id="gn-founders-heading" className="gn-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="gn-lead">
                flowOne is built on practical engineering around genuine business problems—supporting long-term customer
                value rather than rigid software bundles.
              </p>
            </div>
            <div style={{ gridColumn: "span 5" }}>
              <div className="gn-canvas-card">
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
                <p className="gn-body" style={{ color: "var(--gn-graphite)", marginBottom: "0.85rem" }}>
                  Practical engineering focused on genuine operational clarity.
                </p>
                <a href="/founders-diary/" className="gn-mono" style={{ fontSize: "0.78rem", color: "var(--gn-blue)", fontWeight: 600 }}>
                  Read Founder&apos;s Diary →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION TEN — FREQUENTLY ASKED QUESTIONS */}
      <section className="gn-section gn-bg-white" id="gn-faq" aria-labelledby="gn-faq-heading">
        <div className="gn-container">
          <div className="gn-story-grid">
            <div style={{ gridColumn: "span 5" }}>
              <FlowoneEyebrow badge="ANSWERS" title="FREQUENTLY ASKED QUESTIONS" />
              <h2 id="gn-faq-heading" className="gn-h2">
                Good questions deserve clear answers.
              </h2>
              <p className="gn-body">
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

            <div style={{ gridColumn: "span 7", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const panelId = `gn-faq-panel-${idx}`;
                const btnId = `gn-faq-btn-${idx}`;
                return (
                  <article key={item.q} className={`gn-faq-item ${isOpen ? "is-open" : ""}`}>
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        id={btnId}
                        className="gn-faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      >
                        <span>{item.q}</span>
                        <span className="gn-faq-icon" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      aria-hidden={!isOpen}
                      className="gn-faq-collapse"
                    >
                      <div className="gn-faq-collapse-inner">
                        <div className="gn-faq-panel">{item.a}</div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CHAPTER — YOUR NEXT STAGE */}
      <section className="gn-closing" id="gn-closing" aria-labelledby="gn-closing-heading">
        <div className="gn-container">
          <div style={{ maxWidth: "820px" }}>
            <FlowoneEyebrow badge="NEXT STAGE" title="YOUR NEXT STAGE" />
            <h2 id="gn-closing-heading" className="gn-h2">
              Your next stage of growth starts here.
            </h2>
            <p className="gn-lead">
              Tell us where your business is today and which financial workflows you want to improve. Let&apos;s explore
              how flowOne can help.
            </p>
            <div className="gn-actions">
              <button type="button" className="gn-btn-primary" onClick={onOpenDemo}>
                <span>Start a conversation</span>
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="gn-btn-secondary" onClick={onOpenDemo}>
                <span>Connect via WhatsApp / Enquiry</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
