import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";
import {
  FragmentedComplexityDiagram,
  UnrestrictedFlowDiagram,
} from "../../components/startup-visuals/StartupChartsAndDiagrams";

interface HeroProps {
  onDemo: () => void;
}

const CAPABILITIES = [
  {
    id: "c2c",
    label: "Customer-to-Cash",
    summary: "Connect orders, invoicing, receivables, and payment follow-ups in one structured flow.",
    href: "/solutions/customer-to-cash/",
  },
  {
    id: "credit",
    label: "Credit & Collections",
    summary: "Track overdue invoices, customer exposure, and contextual collection reminders.",
    href: "/solutions/credit-management/",
  },
  {
    id: "p2p",
    label: "Procurement & Payables",
    summary: "Organise supplier bills, purchase orders, and approval workflows before payout.",
    href: "/solutions/procure-to-pay/",
  },
  {
    id: "cash",
    label: "Cash & Banking",
    summary: "Bring receivables, payables, and email/WhatsApp bank statement reconciliation together.",
    href: "/solutions/cash-and-banking/",
  },
  {
    id: "gst",
    label: "GST & Compliance",
    summary: "Spot Books vs GSTR-2B mismatches early and coordinate supplier follow-ups.",
    href: "/solutions/gst-compliance/",
  },
  {
    id: "expenses",
    label: "Expense Management",
    summary: "Keep team spending, vendor bills, and approvals organised as transactions multiply.",
    href: "/solutions/expense-management/",
  },
  {
    id: "inventory",
    label: "Inventory Intelligence",
    summary: "Where relevant, connect stock visibility and reorder signals to purchasing and sales.",
    href: "/solutions/inventory-intelligence/",
  },
  {
    id: "docs",
    label: "Document Intelligence",
    summary: "Extract structured fields from invoices and bills with a clear human review state.",
    href: "/platform/document-intelligence/",
  },
  {
    id: "close",
    label: "Financial Close & Controls",
    summary: "Establish repeatable month-end checks, audit trails, and role-based approvals.",
    href: "/solutions/financial-close/",
  },
  {
    id: "connect",
    label: "flowOne Connect",
    summary: "Keep customer and vendor conversations linked directly to financial records.",
    href: "/platform/flowone-connect/",
  },
  {
    id: "ai",
    label: "AI-Assisted Intelligence",
    summary: "Ask operational questions and review AI-highlighted exceptions with human sign-off.",
    href: "/ai/finance-copilot/",
  },
];

export function BeyondHeroAndComplexity({ onDemo }: HeroProps) {
  const [activeCapId, setActiveCapId] = useState(CAPABILITIES[0].id);
  const activeCap = CAPABILITIES.find((c) => c.id === activeCapId) || CAPABILITIES[0];

  return (
    <>
      {/* SECTION 01: HERO — THE UNRESTRICTED FLOW */}
      <section className="sf-hero">
        <div className="sf-container">
          <div className="sf-reading">
            <FlowoneEyebrow badge="Startups" title="flowOne for Startups" />
            <h1 className="sf-display sf-hero-headline">
              Build your business.
              <br />
              <span>Not financial complexity.</span>
            </h1>
            <p className="sf-lead">
              Connect your finance, operations and compliance workflows from the beginning. Start with
              what your business needs today and introduce more capabilities as you grow.
            </p>
            <div className="sf-cta-row">
              <button type="button" className="sf-btn-primary" onClick={onDemo}>
                Talk to our team →
              </button>
              <a href="#beyond-everything-together" className="sf-btn-secondary">
                Explore the experience
              </a>
            </div>
          </div>

          <UnrestrictedFlowDiagram />
        </div>
      </section>

      {/* SECTION 02: COMPLEXITY TAKES SHAPE */}
      <section className="sf-section sf-section--porcelain">
        <div className="sf-container">
          <div className="sf-split">
            <div>
              <FlowoneEyebrow badge="The Challenge" title="Complexity Takes Shape" />
              <h2 className="sf-display sf-h2">
                Growth brings complexity. It doesn&apos;t have to bring chaos.
              </h2>
              <p className="sf-lead">
                As your business grows, customers, suppliers, transactions and compliance
                responsibilities grow with it. Disconnected tools and manual follow-ups can make it
                harder to keep track of everything.
              </p>
            </div>
            <div>
              <FragmentedComplexityDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: EVERYTHING COMES TOGETHER */}
      <section id="beyond-everything-together" className="sf-section">
        <div className="sf-container">
          <div className="sf-reading" style={{ marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Connected Foundation" title="Everything Comes Together" />
            <h2 className="sf-display sf-h2">
              One connected foundation for the way your business works.
            </h2>
          </div>

          <div className="sf-pill-grid" role="group" aria-label="flowOne Capabilities">
            {CAPABILITIES.map((cap) => (
              <button
                key={cap.id}
                type="button"
                aria-pressed={cap.id === activeCapId}
                className={`sf-pill ${cap.id === activeCapId ? "sf-pill--active" : ""}`}
                onClick={() => setActiveCapId(cap.id)}
              >
                {cap.label}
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
            <div style={{ maxWidth: "700px" }}>
              <span
                style={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  color: "#185FA5",
                }}
              >
                Selected Capability
              </span>
              <h3 className="sf-display sf-h3" style={{ marginTop: "0.35rem" }}>
                {activeCap.label}
              </h3>
              <p style={{ margin: 0, fontSize: "1.05rem", lineHeight: 1.6, color: "#374151" }}>
                {activeCap.summary}
              </p>
            </div>
            <a href={activeCap.href} className="sf-btn-secondary">
              Explore {activeCap.label} →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
