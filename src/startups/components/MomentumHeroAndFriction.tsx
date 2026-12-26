import { useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface MomentumHeroProps {
  onTalkToTeam: () => void;
}

const FLOW_NODES = [
  { id: "invoicing", step: "01", label: "Invoicing", note: "Structured GST-ready billing from day one." },
  { id: "receivables", step: "02", label: "Receivables", note: "Due-date tracking & WhatsApp/Email follow-ups." },
  { id: "expenses", step: "03", label: "Expenses", note: "Vendor bills and spend organised in one ledger." },
  { id: "gst", step: "04", label: "GST", note: "Books vs. GSTR-2B exception review before filing." },
  { id: "cash", step: "05", label: "Cash visibility", note: "Expected receipts, payables & statement intake." },
  { id: "approvals", step: "06", label: "Approvals", note: "Policy-checked workflows with human sign-off." },
] as const;

const FRICTIONS = [
  {
    num: "01",
    title: "Customer payment follow-ups increase.",
    consequence: "Invoices, partial receipts, and reminders drift across email threads and WhatsApp chats.",
    tag: "Receivables Drift",
  },
  {
    num: "02",
    title: "Vendor transactions and expenses multiply.",
    consequence: "Bills arrive in mixed formats, making approvals and duplicate checks harder to coordinate.",
    tag: "Spend Fragmentation",
  },
  {
    num: "03",
    title: "GST and financial reconciliation require more attention.",
    consequence: "Matching Books against GSTR-2B and bank statements consumes days at month-end.",
    tag: "Compliance Load",
  },
  {
    num: "04",
    title: "Cash visibility becomes fragmented across systems.",
    consequence: "Founders and finance leads lack a single view of expected inflows versus upcoming payables.",
    tag: "Delayed Clarity",
  },
] as const;

export function MomentumHeroAndFriction({ onTalkToTeam }: MomentumHeroProps) {
  const [activeNodeIdx, setActiveNodeIdx] = useState(4);
  const [activeFrictionIdx, setActiveFrictionIdx] = useState(0);

  return (
    <>
      {/* SECTION 01 — HERO: THE ASCENDING FLOW */}
      <section className="me-hero" aria-labelledby="me-hero-title">
        <div className="me-container">
          <div className="me-hero-inner">
            <FlowoneEyebrow badge="STARTUPS" title="FLOWONE FOR STARTUPS" />
            <h1 id="me-hero-title" className="me-h1">
              Build your business.
              <br />
              Not financial complexity.
            </h1>
            <p className="me-lead">
              Connect your finance, operations and compliance workflows from the beginning. Start with what your
              business needs today and introduce more capabilities as you grow.
            </p>
            <div className="me-actions">
              <button type="button" className="me-btn-primary" onClick={onTalkToTeam}>
                <span>Talk to our team</span>
                <span aria-hidden="true">→</span>
              </button>
              <a href="#momentum-chapters" className="me-btn-secondary">
                <span>Explore how flowOne works</span>
              </a>
            </div>
          </div>

          {/* Signature Visual: The Ascending Flow Sculptural Ribbon */}
          <div
            className="me-ascending-stage"
            role="region"
            aria-label="The Ascending Flow: sculptural financial pathway connecting invoicing through approvals"
          >
            <svg className="me-ribbon-svg" viewBox="0 0 1100 220" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="meRibbonGrad1" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#185FA5" stopOpacity="0.18" />
                  <stop offset="45%" stopColor="#0528F2" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#049DD9" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="meRibbonGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#534AB7" stopOpacity="0.2" />
                  <stop offset="55%" stopColor="#185FA5" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#05C7F2" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              {/* Layered Translucent Sculptural Blades */}
              <path
                d="M-20 198 C 220 192, 340 150, 560 112 C 760 76, 910 38, 1120 18"
                stroke="url(#meRibbonGrad1)"
                strokeWidth="36"
                strokeLinecap="round"
                opacity="0.28"
              />
              <path
                d="M-20 182 C 210 176, 350 132, 560 96 C 760 62, 910 26, 1120 10"
                stroke="url(#meRibbonGrad2)"
                strokeWidth="22"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                d="M-20 168 C 210 162, 355 118, 565 84 C 760 52, 915 18, 1120 4"
                stroke="#0528F2"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M-20 168 C 210 162, 355 118, 565 84 C 760 52, 915 18, 1120 4"
                stroke="#05C7F2"
                strokeWidth="3"
                strokeLinecap="round"
                className="me-ribbon-pulse"
              />
              {/* 6 Connected Nodes along the Ascending Path */}
              {[
                { cx: 110, cy: 158 },
                { cx: 285, cy: 132 },
                { cx: 465, cy: 100 },
                { cx: 650, cy: 70 },
                { cx: 840, cy: 40 },
                { cx: 1010, cy: 16 },
              ].map((pt, idx) => (
                <g key={pt.cx}>
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={idx === activeNodeIdx ? 10 : 6}
                    fill={idx <= activeNodeIdx ? "#0528F2" : "#FFFFFF"}
                    stroke="#0528F2"
                    strokeWidth="2.5"
                  />
                </g>
              ))}
            </svg>

            <div className="me-ascending-nodes" role="group" aria-label="Connected capabilities along The Ascending Flow">
              {FLOW_NODES.map((node, idx) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeIdx(idx)}
                  aria-pressed={activeNodeIdx === idx}
                  className={`me-asc-node ${activeNodeIdx === idx ? "is-active" : ""}`}
                >
                  <span className="me-asc-step">{node.step}</span>
                  <span className="me-asc-label">{node.label}</span>
                </button>
              ))}
            </div>

            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "0.75rem",
              }}
              aria-live="polite"
            >
              <span className="me-body" style={{ color: "var(--me-ink)", fontWeight: 700 }}>
                {FLOW_NODES[activeNodeIdx].label}:{" "}
                <span style={{ fontWeight: 400, color: "var(--me-muted)" }}>{FLOW_NODES[activeNodeIdx].note}</span>
              </span>
              <span className="me-mono" style={{ fontSize: "0.74rem", color: "var(--me-blue)" }}>
                The Ascending Flow · Illustrative progression
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — WHEN GROWTH CREATES FRICTION */}
      <section className="me-section me-bg-porcelain" id="growth-friction" aria-labelledby="friction-heading">
        <div className="me-container">
          <div className="me-friction-layout">
            <div className="me-friction-copy">
              <FlowoneEyebrow badge="FRICTION" title="WHEN GROWTH CREATES FRICTION" />
              <h2 id="friction-heading" className="me-h2">
                Growth brings complexity. It doesn&apos;t have to bring chaos.
              </h2>
              <p className="me-lead">
                As your business grows, customers, suppliers, transactions and compliance responsibilities grow with it.
                Disconnected tools and manual follow-ups can make it harder to keep track of everything.
              </p>
            </div>

            <div className="me-friction-canvas" role="list" aria-label="Four operational friction points">
              {FRICTIONS.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  role="listitem"
                  onClick={() => setActiveFrictionIdx(idx)}
                  onMouseEnter={() => setActiveFrictionIdx(idx)}
                  className={`me-friction-item ${activeFrictionIdx === idx ? "is-active" : ""}`}
                >
                  <span className="me-friction-num">{item.num}</span>
                  <div>
                    <span className="me-friction-title">{item.title}</span>
                    <span className="me-friction-consequence">{item.consequence}</span>
                  </div>
                  <span className="me-friction-tag">{item.tag}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
