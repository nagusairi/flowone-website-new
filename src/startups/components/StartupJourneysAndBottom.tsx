import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface BottomSectionsProps {
  onOpenDemo: () => void;
}

const JOURNEYS = [
  {
    title: "B2B product and service startups",
    focus: "Focus on receivables, collections, expenses and financial visibility.",
    href: "#bento-receivables",
    linkLabel: "Explore receivables & cash",
  },
  {
    title: "Trading and distribution startups",
    focus: "Focus on customer credit, collections, inventory and procurement.",
    href: "#growth-journey",
    linkLabel: "Explore growth workflows",
  },
  {
    title: "Emerging manufacturing businesses",
    focus: "Focus on suppliers, stock visibility, connected finance and operational workflows.",
    href: "#bento-procurement",
    linkLabel: "Explore supplier & ops flows",
  },
  {
    title: "Growing finance teams",
    focus: "Focus on reconciliation, approvals, financial controls and predictive insights.",
    href: "#ai-copilot",
    linkLabel: "Explore controls & Copilot",
  },
] as const;

const FAQS = [
  {
    q: "What is flowOne for startups?",
    a: "flowOne is an AI-powered Unified Finance Operations Platform that connects finance, operations, compliance, communication, and workflows. For startups, it provides a structured foundation that grows alongside the business without forcing a full ERP replacement.",
  },
  {
    q: "Is flowOne suitable for a startup with a small finance team?",
    a: "Yes. flowOne is designed so founders, lean finance teams, and accountants can coordinate invoicing, collections, vendor bills, and reconciliation in one shared workspace with clear review states.",
  },
  {
    q: "Can flowOne work alongside Tally or existing accounting software?",
    a: "flowOne is built to work alongside supported accounting and business systems such as Tally, Zoho, and SAP, depending on your business setup and workflow requirements.",
  },
  {
    q: "Can we start with selected finance workflows?",
    a: "Yes. You can begin with specific priorities—such as receivables, expense organisation, or GST exception review—and introduce additional capabilities as your operational complexity increases.",
  },
  {
    q: "How does flowOne support Indian GST compliance?",
    a: "flowOne helps finance teams review Books versus GSTR-2B reconciliation, surface missing-invoice exceptions, track input tax credit information, and coordinate filing workflows in a connected environment.",
  },
  {
    q: "How does AI support startup finance operations?",
    a: "AI assists with extracting structured fields from business documents, matching Email or WhatsApp bank statement entries, and surfacing receivables or cash exceptions. Financial approvals and actions remain human-reviewed.",
  },
  {
    q: "Can flowOne support a business as its operations become more complex?",
    a: "Yes. As transaction volumes, suppliers, warehouses, or approval layers expand, you can enable procurement controls, inventory intelligence, and multi-step governance on the same platform.",
  },
  {
    q: "How is flowOne pricing determined?",
    a: "Pricing is shaped by your finance operations, transaction volumes, active workflows, and integration requirements. Speak with our team to review your scope and relevant capabilities.",
  },
] as const;

export function StartupJourneysAndBottom({ onOpenDemo }: BottomSectionsProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      {/* SECTION 07 — BUILT FOR DIFFERENT STARTUP JOURNEYS */}
      <section className="sm-section sm-bg-soft" id="startup-journeys" aria-labelledby="journeys-heading">
        <div className="sm-container">
          <div className="sm-section-head">
            <div className="sm-section-head-main">
              <FlowoneEyebrow badge="AUDIENCES" title="BUILT FOR YOUR MODEL" />
              <h2 id="journeys-heading" className="sm-h2">
                Different businesses. Different starting points.
              </h2>
            </div>
            <div className="sm-section-head-side">
              <p className="sm-body">
                Start with the operational workflows that matter most to your business model and expand as teams and
                transaction complexity grow.
              </p>
            </div>
          </div>

          <div className="sm-journeys-grid">
            {JOURNEYS.map((j) => (
              <article key={j.title} className="sm-journey-card">
                <div>
                  <h3 className="sm-h3">{j.title}</h3>
                  <p className="sm-body">{j.focus}</p>
                </div>
                <a href={j.href} className="sm-journey-link">
                  <span>{j.linkLabel}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — PRICING AND ADOPTION */}
      <section className="sm-section sm-bg-white" id="pricing-adoption" aria-labelledby="pricing-heading">
        <div className="sm-container">
          <div className="sm-split-banner">
            <div className="sm-split-main">
              <FlowoneEyebrow badge="ADOPTION" title="PRICING & ADOPTION" />
              <h2 id="pricing-heading" className="sm-h2">
                Start with what matters to your business.
              </h2>
              <p className="sm-lead">
                Your finance operations, transaction volumes, workflows and integration requirements shape your
                implementation.
              </p>
              <p className="sm-body" style={{ marginTop: "0.75rem" }}>
                Talk to our team to understand which flowOne capabilities are relevant to your business and what your
                proposed scope will involve.
              </p>
            </div>
            <div className="sm-split-aside">
              <div className="sm-philosophy-card" style={{ borderColor: "var(--sm-border-strong)" }}>
                <p className="sm-body" style={{ marginBottom: "1.25rem" }}>
                  No rigid one-size-fits-all bundles. Review capabilities and implementation scope with our team.
                </p>
                <div className="sm-actions" style={{ marginTop: 0 }}>
                  <a href="/pricing/" className="sm-btn-primary">
                    <span>Explore pricing</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <button type="button" className="sm-btn-secondary" onClick={onOpenDemo}>
                    <span>Talk to our team</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — FOUNDERS' PERSPECTIVE */}
      <section className="sm-section sm-bg-ice" id="founders-perspective" aria-labelledby="founders-heading">
        <div className="sm-container">
          <div className="sm-split-banner">
            <div className="sm-split-main">
              <FlowoneEyebrow badge="PHILOSOPHY" title="FOUNDERS' PERSPECTIVE" />
              <h2 id="founders-heading" className="sm-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="sm-lead">
                flowOne is built around a straightforward product philosophy: build practical solutions around genuine
                business problems, prioritise meaningful customer outcomes, and support long-term value as operations
                evolve.
              </p>
            </div>
            <div className="sm-split-aside">
              <div className="sm-philosophy-card">
                <div className="sm-founder-avatars" aria-hidden="true">
                  <img src="/assets/founder-man.jpg" alt="" className="sm-founder-avatar" loading="lazy" />
                  <img src="/assets/founder-woman.jpg" alt="" className="sm-founder-avatar" loading="lazy" />
                </div>
                <p className="sm-body" style={{ color: "var(--sm-graphite)", marginBottom: "1rem" }}>
                  Every workflow should reduce operational friction for founders, finance managers, and accountants—not
                  add another disconnected tool to manage.
                </p>
                <a href="/founders-diary/" className="sm-journey-link">
                  <span>Read Founder&apos;s Diary</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FREQUENTLY ASKED QUESTIONS (PRICING-STYLE ACCORDION) */}
      <section className="sm-section sm-bg-white" id="startups-faq" aria-labelledby="faq-heading">
        <div className="sm-container">
          <div className="sm-faq-split">
            <div className="sm-faq-aside">
              <FlowoneEyebrow badge="ANSWERS" title="FREQUENTLY ASKED QUESTIONS" />
              <h2 id="faq-heading" className="sm-h2">
                Good questions deserve clear answers.
              </h2>
              <p className="sm-body" style={{ marginTop: "0.75rem" }}>
                Have a specific situation in mind?{" "}
                <button type="button" className="sm-faq-talk-btn" onClick={onOpenDemo}>
                  Talk to our team ↗
                </button>
              </p>
            </div>

            <div className="sm-faq-accordion">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const panelId = `startups-faq-panel-${idx}`;
                const btnId = `startups-faq-btn-${idx}`;
                return (
                  <article key={item.q} className={`sm-faq-acc-item ${isOpen ? "is-open" : ""}`}>
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        id={btnId}
                        className="sm-faq-acc-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      >
                        <span>{item.q}</span>
                        <span className="sm-faq-acc-icon" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      aria-hidden={!isOpen}
                      className="sm-faq-acc-collapse"
                    >
                      <div className="sm-faq-acc-collapse-inner">
                        <div className="sm-faq-acc-panel">{item.a}</div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — FINAL CONVERSION */}
      <section className="sm-section sm-bg-soft" id="startups-cta" aria-labelledby="final-cta-heading">
        <div className="sm-container">
          <div className="sm-final-cta">
            <svg
              className="sm-final-cta-streams"
              viewBox="0 0 1200 420"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="smCtaGlow" cx="96%" cy="48%" r="48%">
                  <stop offset="0%" stopColor="#E0F7FF" stopOpacity="0.9" />
                  <stop offset="22%" stopColor="#05C7F2" stopOpacity="0.55" />
                  <stop offset="58%" stopColor="#0528F2" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#080C18" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1200" height="420" fill="url(#smCtaGlow)" />
              <path d="M1220 200 C940 130, 640 70, 220 -20" stroke="#60A5FA" strokeOpacity="0.38" strokeWidth="1.4" />
              <path d="M1220 202 C930 160, 620 125, 240 40" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" />
              <path d="M1220 205 C920 190, 600 185, 260 140" stroke="#93C5FD" strokeOpacity="0.32" strokeWidth="1" />
              <path d="M1220 208 C920 230, 600 260, 260 300" stroke="#3B82F6" strokeOpacity="0.36" strokeWidth="1.3" />
              <path d="M1220 210 C940 270, 640 340, 280 430" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.2" />
              <path d="M1220 212 C960 300, 720 390, 420 460" stroke="#818CF8" strokeOpacity="0.35" strokeWidth="1.2" />
            </svg>

            <div className="sm-final-cta-content">
              <h2 id="final-cta-heading" className="sm-final-cta-title">
                Build your financial foundations today.
              </h2>
              <p className="sm-final-cta-desc">
                Tell us where your business is today and which financial workflows you want to improve. Let&apos;s
                explore how flowOne can help.
              </p>

              <div className="sm-actions">
                <button type="button" className="sm-btn-cta-primary" onClick={onOpenDemo}>
                  <span>Start a conversation</span>
                  <span aria-hidden="true">→</span>
                </button>
                <button type="button" className="sm-btn-cta-outline" onClick={onOpenDemo}>
                  <span>Connect via WhatsApp / Enquiry</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
