import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface MomentumBottomProps {
  onOpenDemo: () => void;
}

const AUDIENCES = [
  {
    num: "01",
    title: "B2B product and service startups",
    summary: "Receivables, collections, expenses and cash visibility.",
    detail:
      "Connect recurring or milestone invoicing, track overdue customer follow-ups, and keep team expenses organised without spreadsheet drift.",
    href: "#momentum-chapters",
    cta: "Explore cash & receivables",
  },
  {
    num: "02",
    title: "Trading and distribution startups",
    summary: "Credit management, collections, procurement and inventory.",
    detail:
      "Manage customer credit exposure, coordinate collections over WhatsApp Business and Email, and align supplier bills with stock movement.",
    href: "#me-growth-journey",
    cta: "Explore growth capabilities",
  },
  {
    num: "03",
    title: "Emerging manufacturing businesses",
    summary: "Supplier workflows, stock visibility and connected finance.",
    detail:
      "Keep purchase orders, vendor invoices, GST reconciliation, and inventory intelligence aligned as supplier networks expand.",
    href: "#momentum-chapters",
    cta: "Explore spending & compliance",
  },
  {
    num: "04",
    title: "Growing finance teams",
    summary: "Reconciliation, approvals, financial controls and predictive insights.",
    detail:
      "Standardise policy-checked approvals, streamline Books vs. GSTR-2B review, and equip controllers with AI-assisted exception briefs.",
    href: "#me-intelligence-moment",
    cta: "Explore Finance Copilot",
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
    q: "Can we start with selected workflows?",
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
    q: "Can flowOne support increasingly complex operations?",
    a: "Yes. As transaction volumes, suppliers, warehouses, or approval layers expand, you can enable procurement controls, inventory intelligence, and multi-step governance on the same platform.",
  },
  {
    q: "How is pricing determined?",
    a: "Pricing is shaped by your finance operations, transaction volumes, active workflows, and integration requirements. Speak with our team to review your scope and relevant capabilities.",
  },
] as const;

export function MomentumBottomSections({ onOpenDemo }: MomentumBottomProps) {
  const [selectedAudienceIdx, setSelectedAudienceIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const currentAudience = AUDIENCES[selectedAudienceIdx];

  return (
    <>
      {/* SECTION 07 — DIFFERENT STARTUP JOURNEYS (EDITORIAL INDEX) */}
      <section className="me-section me-bg-white" id="me-audiences" aria-labelledby="me-audiences-heading">
        <div className="me-container">
          <div style={{ maxWidth: "760px" }}>
            <FlowoneEyebrow badge="JOURNEYS" title="DIFFERENT STARTUP JOURNEYS" />
            <h2 id="me-audiences-heading" className="me-h2">
              Different businesses. Different starting points.
            </h2>
          </div>

          <div className="me-index-grid">
            <div className="me-index-list" role="list" aria-label="Startup audience index">
              {AUDIENCES.map((aud, idx) => (
                <button
                  key={aud.num}
                  type="button"
                  role="listitem"
                  onClick={() => setSelectedAudienceIdx(idx)}
                  aria-pressed={selectedAudienceIdx === idx}
                  className={`me-friction-item ${selectedAudienceIdx === idx ? "is-active" : ""}`}
                >
                  <span className="me-friction-num">{aud.num}</span>
                  <div>
                    <span className="me-friction-title">{aud.title}</span>
                    <span className="me-friction-consequence">{aud.summary}</span>
                  </div>
                  <span className="me-friction-tag">{selectedAudienceIdx === idx ? "Selected" : "View"}</span>
                </button>
              ))}
            </div>

            <div className="me-index-detail" aria-live="polite">
              <span className="me-mono" style={{ fontSize: "0.74rem", color: "var(--me-blue)", display: "block", marginBottom: "0.5rem" }}>
                AUDIENCE {currentAudience.num} · FOCUS
              </span>
              <h3 className="me-h3">{currentAudience.title}</h3>
              <p className="me-lead" style={{ marginBottom: "1.5rem" }}>
                {currentAudience.detail}
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
                <a href={currentAudience.href} className="me-btn-primary">
                  <span>{currentAudience.cta}</span>
                  <span aria-hidden="true">→</span>
                </a>
                <button type="button" className="me-btn-secondary" onClick={onOpenDemo}>
                  <span>Talk to our team</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — ADOPTION AND PRICING */}
      <section className="me-section me-bg-porcelain" id="me-pricing" aria-labelledby="me-pricing-heading">
        <div className="me-container">
          <div className="me-chapter-grid">
            <div className="me-chapter-copy" style={{ gridColumn: "span 7" }}>
              <FlowoneEyebrow badge="ADOPTION" title="ADOPTION & PRICING" />
              <h2 id="me-pricing-heading" className="me-h2">
                You don&apos;t need everything on day one.
              </h2>
              <p className="me-lead">
                Your business priorities, transaction volumes, workflows and integration requirements shape your
                implementation. Start a conversation to explore which flowOne capabilities are relevant to your
                business.
              </p>
              <div className="me-actions">
                <a href="/pricing/" className="me-btn-primary">
                  <span>Explore pricing</span>
                  <span aria-hidden="true">→</span>
                </a>
                <button type="button" className="me-btn-secondary" onClick={onOpenDemo}>
                  <span>Discuss your scope</span>
                </button>
              </div>
            </div>
            <div className="me-chapter-visual" style={{ gridColumn: "span 5" }}>
              <div className="me-stage-surface">
                <span className="me-mono" style={{ fontSize: "0.72rem", color: "var(--me-blue)", display: "block", marginBottom: "0.5rem" }}>
                  MODULAR ADOPTION
                </span>
                <p className="me-body" style={{ color: "var(--me-graphite)" }}>
                  Start with the workflows creating friction today and introduce additional capabilities as transaction
                  volumes and team structure evolve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — THE FOUNDERS' PERSPECTIVE */}
      <section className="me-section me-bg-ice" id="me-founders" aria-labelledby="me-founders-heading">
        <div className="me-container">
          <div className="me-chapter-grid">
            <div className="me-chapter-copy" style={{ gridColumn: "span 7" }}>
              <FlowoneEyebrow badge="PERSPECTIVE" title="THE FOUNDERS' PERSPECTIVE" />
              <h2 id="me-founders-heading" className="me-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="me-lead">
                flowOne is guided by practical engineering around genuine business challenges—building connected
                workflows that deliver long-term operational value rather than rigid software packages.
              </p>
            </div>
            <div className="me-chapter-visual" style={{ gridColumn: "span 5" }}>
              <div className="me-stage-surface">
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
                <p className="me-body" style={{ color: "var(--me-graphite)", marginBottom: "1rem" }}>
                  Every workflow should reduce operational friction for founders, finance managers, and accountants.
                </p>
                <a href="/founders-diary/" className="me-mono" style={{ fontSize: "0.8rem", color: "var(--me-blue)", fontWeight: 600 }}>
                  Read Founder&apos;s Diary →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FREQUENTLY ASKED QUESTIONS */}
      <section className="me-section me-bg-white" id="me-faq" aria-labelledby="me-faq-heading">
        <div className="me-container">
          <div className="me-index-grid">
            <div style={{ gridColumn: "span 5" }}>
              <FlowoneEyebrow badge="ANSWERS" title="FREQUENTLY ASKED QUESTIONS" />
              <h2 id="me-faq-heading" className="me-h2">
                Good questions deserve clear answers.
              </h2>
              <p className="me-body">
                Have a specific situation in mind?{" "}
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
                const panelId = `me-faq-panel-${idx}`;
                const btnId = `me-faq-btn-${idx}`;
                return (
                  <article
                    key={item.q}
                    style={{
                      background: isOpen ? "#0528F2" : "#FFFFFF",
                      color: isOpen ? "#FFFFFF" : "#0D0D0D",
                      border: `1px solid ${isOpen ? "#0528F2" : "#DDE3EA"}`,
                      borderRadius: "12px",
                    }}
                  >
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        id={btnId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        style={{
                          width: "100%",
                          minHeight: "54px",
                          padding: "1rem 1.25rem",
                          background: "transparent",
                          border: "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "1rem",
                          textAlign: "left",
                          cursor: "pointer",
                          fontWeight: 700,
                          fontSize: "1rem",
                          color: isOpen ? "#FFFFFF" : "#0D0D0D",
                        }}
                      >
                        <span>{item.q}</span>
                        <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      hidden={!isOpen}
                      style={{
                        padding: "0 1.25rem 1.15rem",
                        fontSize: "0.95rem",
                        lineHeight: 1.6,
                        color: "rgba(255,255,255,0.92)",
                      }}
                    >
                      {item.a}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — CINEMATIC CONVERSION */}
      <section className="me-closing" id="me-conversion" aria-labelledby="me-closing-heading">
        <div className="me-container">
          <div style={{ maxWidth: "820px", marginInline: "auto" }}>
            <FlowoneEyebrow badge="CONVERGENCE" title="THE ASCENDING FLOW" />
            <h2 id="me-closing-heading" className="me-h2">
              Your next stage of growth starts with stronger foundations.
            </h2>
            <p className="me-lead">
              Tell us where your business is today and which financial workflows you want to improve. Let&apos;s explore
              how flowOne can help.
            </p>
            <div className="me-actions">
              <button type="button" className="me-btn-primary" onClick={onOpenDemo}>
                <span>Start a conversation</span>
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="me-btn-secondary" onClick={onOpenDemo}>
                <span>Connect via WhatsApp / Enquiry</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
