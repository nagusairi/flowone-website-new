import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface ArchBottomProps {
  onOpenDemo: () => void;
}

const AUDIENCES = [
  {
    num: "01",
    title: "B2B product and service startups",
    summary: "Receivables, collections, expenses and cash visibility.",
    workflow: "Invoice dispatch → Payment follow-ups → Expense tracking → Cash overview",
    href: "#ap-foundation",
  },
  {
    num: "02",
    title: "Trading and distribution startups",
    summary: "Customer credit, procurement, collections and stock visibility.",
    workflow: "Customer credit terms → Collections → Supplier bills → Inventory alignment",
    href: "#ap-layers",
  },
  {
    num: "03",
    title: "Emerging manufacturing businesses",
    summary: "Supplier workflows, inventory management and connected finance.",
    workflow: "Procurement → Vendor bills → Stock visibility → GST reconciliation",
    href: "#ap-procurement",
  },
  {
    num: "04",
    title: "Growing finance teams",
    summary: "Reconciliation, approvals, financial controls and predictive insights.",
    workflow: "Statement intake → Books vs. 2B review → Policy approvals → Copilot insights",
    href: "#ap-intelligence",
  },
] as const;

const FAQS = [
  {
    q: "What is flowOne for startups?",
    a: "flowOne is an AI-powered Unified Finance Operations Platform that connects finance, operations, compliance, communication, and workflows. For startups, it provides a structured foundation that grows alongside the business without forcing a full ERP replacement.",
  },
  {
    q: "Is flowOne suitable for small finance teams?",
    a: "Yes. flowOne is designed so founders, lean finance teams, and accountants can coordinate invoicing, collections, vendor bills, and reconciliation in one shared workspace with clear review states.",
  },
  {
    q: "Does flowOne work alongside Tally?",
    a: "flowOne is built to work alongside supported accounting and business systems such as Tally, Zoho, and SAP, depending on your business setup and workflow requirements.",
  },
  {
    q: "Can a startup begin with selected workflows?",
    a: "Yes. You can begin with specific priorities—such as receivables, expense organisation, or GST exception review—and introduce additional capabilities as your operational complexity increases.",
  },
  {
    q: "How does flowOne support GST compliance?",
    a: "flowOne helps finance teams review Books versus GSTR-2B reconciliation, surface missing-invoice exceptions, track input tax credit information, and coordinate filing workflows in a connected environment.",
  },
  {
    q: "How does AI support finance operations?",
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

export function ArchBottomSections({ onOpenDemo }: ArchBottomProps) {
  const [activeAudIdx, setActiveAudIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const currentAud = AUDIENCES[activeAudIdx];

  return (
    <>
      {/* SECTION 07 — DIFFERENT BUSINESS FOUNDATIONS */}
      <section className="ap-section ap-bg-white" id="ap-audiences" aria-labelledby="ap-aud-heading">
        <div className="ap-container">
          <div style={{ maxWidth: "740px", marginBottom: "2.5rem" }}>
            <FlowoneEyebrow badge="FOUNDATIONS" title="DIFFERENT BUSINESS FOUNDATIONS" />
            <h2 id="ap-aud-heading" className="ap-h2">
              Different businesses. Different starting points.
            </h2>
          </div>

          <div className="ap-split-12">
            <div className="ap-col-6" role="list" aria-label="Business foundation index">
              {AUDIENCES.map((aud, idx) => (
                <button
                  key={aud.num}
                  type="button"
                  role="listitem"
                  aria-pressed={activeAudIdx === idx}
                  onClick={() => setActiveAudIdx(idx)}
                  className={`ap-index-row ${activeAudIdx === idx ? "is-active" : ""}`}
                >
                  <span className="ap-index-num">{aud.num}</span>
                  <div>
                    <span className="ap-index-title" style={{ display: "block" }}>{aud.title}</span>
                    <span className="ap-body" style={{ fontSize: "0.86rem" }}>{aud.summary}</span>
                  </div>
                  <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-blue)" }}>
                    {activeAudIdx === idx ? "ACTIVE" : "SELECT"}
                  </span>
                </button>
              ))}
            </div>

            <div className="ap-col-6">
              <div className="ap-panel" aria-live="polite">
                <span className="ap-mono" style={{ fontSize: "0.72rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.4rem" }}>
                  WORKFLOW BLUEPRINT · {currentAud.num}
                </span>
                <h3 className="ap-h3">{currentAud.title}</h3>
                <p className="ap-body" style={{ color: "var(--ap-graphite)", marginBottom: "1rem" }}>
                  {currentAud.summary}
                </p>
                <div className="ap-kv-row" style={{ marginBottom: "1.25rem" }}>
                  <span className="ap-mono" style={{ fontSize: "0.78rem", color: "var(--ap-blue)" }}>
                    {currentAud.workflow}
                  </span>
                </div>
                <a href={currentAud.href} className="ap-btn-secondary">
                  <span>View relevant workflows →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — MODULAR ADOPTION AND PRICING */}
      <section className="ap-section ap-bg-soft" id="ap-pricing" aria-labelledby="ap-pricing-heading">
        <div className="ap-container">
          <div className="ap-split-12">
            <div className="ap-col-7">
              <FlowoneEyebrow badge="MODULARITY" title="MODULAR ADOPTION & PRICING" />
              <h2 id="ap-pricing-heading" className="ap-h2">
                Build only what your business needs.
              </h2>
              <p className="ap-lead">
                Your priorities, transaction volumes, workflows and integration requirements shape your implementation.
                Explore which flowOne capabilities are relevant to your business today.
              </p>
              <div className="ap-actions">
                <a href="/pricing/" className="ap-btn-primary">
                  <span>Explore pricing</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <button type="button" className="ap-btn-secondary" onClick={onOpenDemo}>
                  <span>Talk to our team</span>
                </button>
              </div>
            </div>

            <div className="ap-col-5">
              <div className="ap-panel" style={{ background: "var(--ap-white)" }} aria-label="Minimalist modular expansion diagram">
                <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.75rem" }}>
                  EXPANSION ARCHITECTURE
                </span>
                <div className="ap-kv-row">
                  <span>Base Structure</span>
                  <strong className="ap-mono">Core Workflows</strong>
                </div>
                <div className="ap-kv-row">
                  <span>Expandable Modules</span>
                  <strong className="ap-mono">Added as Needed</strong>
                </div>
                <div className="ap-kv-row">
                  <span>Commercial Scope</span>
                  <strong className="ap-mono">Tailored Proposal</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — FOUNDER PHILOSOPHY */}
      <section className="ap-section ap-bg-ice" id="ap-founders" aria-labelledby="ap-founders-heading">
        <div className="ap-container">
          <div className="ap-split-12">
            <div className="ap-col-7">
              <FlowoneEyebrow badge="PHILOSOPHY" title="FOUNDER PHILOSOPHY" />
              <h2 id="ap-founders-heading" className="ap-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="ap-lead">
                flowOne is built on practical engineering around genuine business challenges—focused on delivering
                lasting operational clarity rather than rigid software bundles.
              </p>
            </div>
            <div className="ap-col-5">
              <div className="ap-panel" style={{ background: "var(--ap-white)" }}>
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
                <p className="ap-body" style={{ color: "var(--ap-graphite)", marginBottom: "0.85rem" }}>
                  Practical engineering, clear financial structure, and long-term customer value.
                </p>
                <a href="/founders-diary/" className="ap-mono" style={{ fontSize: "0.78rem", color: "var(--ap-blue)", fontWeight: 600 }}>
                  Read Founder&apos;s Diary →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FREQUENTLY ASKED QUESTIONS */}
      <section className="ap-section ap-bg-white" id="ap-faq" aria-labelledby="ap-faq-heading">
        <div className="ap-container">
          <div className="ap-split-12">
            <div className="ap-col-5">
              <FlowoneEyebrow badge="ANSWERS" title="FREQUENTLY ASKED QUESTIONS" />
              <h2 id="ap-faq-heading" className="ap-h2">
                Good questions deserve clear answers.
              </h2>
              <p className="ap-body">
                Have a specific setup in mind?{" "}
                <button
                  type="button"
                  onClick={onOpenDemo}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "var(--ap-blue)",
                    fontWeight: 700,
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Talk to our team ↗
                </button>
              </p>
            </div>

            <div className="ap-col-7">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const panelId = `ap-faq-panel-${idx}`;
                const btnId = `ap-faq-btn-${idx}`;
                return (
                  <article key={item.q} className={`ap-faq-item ${isOpen ? "is-open" : ""}`}>
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        id={btnId}
                        className="ap-faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      >
                        <span>{item.q}</span>
                        <span className="ap-faq-icon" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      aria-hidden={!isOpen}
                      className="ap-faq-collapse"
                    >
                      <div className="ap-faq-collapse-inner">
                        <div className="ap-faq-panel">{item.a}</div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — THE FINAL FOUNDATION */}
      <section className="ap-section ap-bg-ice" id="ap-final-foundation" aria-labelledby="ap-final-heading">
        <div className="ap-container">
          <div className="ap-split-12" style={{ alignItems: "center" }}>
            <div className="ap-col-7">
              <FlowoneEyebrow badge="FOUNDATION" title="THE FINAL FOUNDATION" />
              <h2 id="ap-final-heading" className="ap-h2">
                Build your business on stronger financial foundations.
              </h2>
              <p className="ap-lead">
                Tell us where your business is today and which financial workflows you want to improve. Let&apos;s
                explore how flowOne can help.
              </p>
              <div className="ap-actions">
                <button type="button" className="ap-btn-primary" onClick={onOpenDemo}>
                  <span>Start a conversation</span>
                  <span aria-hidden="true">↗</span>
                </button>
                <button type="button" className="ap-btn-secondary" onClick={onOpenDemo}>
                  <span>Connect via WhatsApp / Enquiry</span>
                </button>
              </div>
            </div>

            <div className="ap-col-5">
              <div className="ap-arch-canvas" style={{ background: "var(--ap-white)" }} aria-label="Assembled 4-layer financial structure">
                <span className="ap-mono" style={{ fontSize: "0.7rem", color: "var(--ap-blue)", display: "block", marginBottom: "0.75rem" }}>
                  ASSEMBLED ARCHITECTURE · 4/4 LAYERS
                </span>
                <div className="ap-iso-stack">
                  <div className="ap-iso-slab is-active" style={{ gridTemplateColumns: "82px 1fr" }}>
                    <span className="ap-iso-layer">LAYER 01</span>
                    <span className="ap-iso-title">Financial foundations</span>
                  </div>
                  <div className="ap-iso-slab is-active" style={{ gridTemplateColumns: "82px 1fr" }}>
                    <span className="ap-iso-layer">LAYER 02</span>
                    <span className="ap-iso-title">Connected operations</span>
                  </div>
                  <div className="ap-iso-slab is-active" style={{ gridTemplateColumns: "82px 1fr" }}>
                    <span className="ap-iso-layer">LAYER 03</span>
                    <span className="ap-iso-title">Financial controls</span>
                  </div>
                  <div className="ap-iso-slab is-top is-active" style={{ gridTemplateColumns: "82px 1fr" }}>
                    <span className="ap-iso-layer">LAYER 04</span>
                    <span className="ap-iso-title">Intelligence</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
