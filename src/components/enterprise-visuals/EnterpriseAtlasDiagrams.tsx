import { useState } from "react";
import "./enterprise-visuals.css";

const ATLAS_TERRITORIES = [
  {
    id: "rev-ar",
    x: 40,
    y: 36,
    name: "Revenue & Receivables",
    metric: "₹18.40 Cr Open",
    processes: ["Order-to-Invoice", "Ageing Queues", "Dispute Tracking"],
    explanation: "Tracks billed credit sales, overdue ageing buckets, and customer payment priorities across operating units.",
    href: "/solutions/customer-to-cash/",
  },
  {
    id: "credit",
    x: 245,
    y: 36,
    name: "Customer Credit",
    metric: "Exposure Guard",
    processes: ["Limit Monitoring", "Overdue Escalation", "Release Review"],
    explanation: "Evaluates customer credit exposure against limits before order dispatch.",
    href: "/solutions/credit-management/",
  },
  {
    id: "proc-ap",
    x: 450,
    y: 36,
    name: "Procurement & Payables",
    metric: "₹11.20 Cr Queued",
    processes: ["PO Commitments", "Vendor Bills", "Approval Holds"],
    explanation: "Connects purchase orders, supplier invoices, and upcoming payable schedules.",
    href: "/solutions/procure-to-pay/",
  },
  {
    id: "inv-wh",
    x: 655,
    y: 36,
    name: "Inventory & Warehouse",
    metric: "₹24.10 Cr Stock",
    processes: ["Plant & Depot Stock", "Slow-Moving Alerts", "GRN Context"],
    explanation: "Links physical stock levels and slow-moving capital across plants and depots with finance.",
    href: "/solutions/inventory-intelligence/",
  },
  {
    id: "cash-bank",
    x: 40,
    y: 162,
    name: "Cash & Banking",
    metric: "₹9.60 Cr Recorded",
    processes: ["Email/WhatsApp Statements", "AI-Assisted Matching", "Liquidity View"],
    explanation: "Consolidates recorded cash and statement-matched receipts and disbursements.",
    href: "/solutions/cash-and-banking/",
  },
  {
    id: "close",
    x: 245,
    y: 162,
    name: "Financial Close",
    metric: "94% Reviewed",
    processes: ["Close Checklists", "Inter-Unit Cut-Offs", "Controller Sign-Off"],
    explanation: "Organises period-end schedules, unresolved items, and controller review queues.",
    href: "/solutions/financial-close/",
  },
  {
    id: "gst",
    x: 450,
    y: 162,
    name: "GST & Compliance",
    metric: "1,264 / 1,280 Match",
    processes: ["Books vs GSTR-2B", "ITC Exception Review", "Vendor Follow-Up"],
    explanation: "Highlights missing or mismatched supplier filings before statutory return preparation.",
    href: "/solutions/gst-compliance/",
  },
  {
    id: "gov",
    x: 655,
    y: 162,
    name: "Governance & Intelligence",
    metric: "Copilot Signals",
    processes: ["Multi-Step Approvals", "flowOne Connect", "AI Exception Briefs"],
    explanation: "Embeds workflow approvals, contextual collaboration, and AI-assisted decision briefs.",
    href: "/ai/finance-copilot/",
  },
];

export function EnterpriseAtlasHeroDiagram({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <div className="ent-exhibit" role="region" aria-label="Enterprise Intelligence Atlas: 8 Connected Information Territories">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Cartographic Landscape · Illustrative</span>
          <h3 className="ent-exhibit-title">Eight Interconnected Enterprise Territories</h3>
        </div>
        <span className="ent-tag">Atlas Overview</span>
      </div>

      <svg
        viewBox="0 0 880 265"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Topographic information atlas connecting 8 enterprise financial and operational territories"
      >
        {/* Topographic contour lines */}
        <ellipse cx="440" cy="132" rx="410" ry="118" fill="none" stroke="#EDF1F7" strokeWidth="1.2" />
        <ellipse cx="440" cy="132" rx="330" ry="92" fill="none" stroke="#EAF3FC" strokeWidth="1.2" />
        <ellipse cx="440" cy="132" rx="220" ry="62" fill="none" stroke="#F0EEFF" strokeWidth="1.2" />

        {/* Pathways */}
        <path
          d="M 130 96 L 130 130 L 745 130 M 335 96 L 335 162 M 540 96 L 540 162 M 745 96 L 745 162 M 130 130 L 130 162"
          fill="none"
          stroke="#185FA5"
          strokeWidth="1.75"
          strokeDasharray={reducedMotion ? undefined : "6 5"}
        >
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" from="22" to="0" dur="2.8s" repeatCount="indefinite" />
          )}
        </path>

        {ATLAS_TERRITORIES.map((t, idx) => (
          <g key={t.id}>
            <rect
              x={t.x}
              y={t.y}
              width="185"
              height="62"
              rx="4"
              fill="#FFFFFF"
              stroke={idx === 7 ? "#534AB7" : "#185FA5"}
              strokeWidth="1.35"
            />
            <text x={t.x + 12} y={t.y + 25} fontSize="11.5" fontWeight="700" fill="#101828" fontFamily="Lorin, sans-serif">
              {t.name}
            </text>
            <text x={t.x + 12} y={t.y + 45} fontSize="10" fill={idx === 7 ? "#534AB7" : "#185FA5"} fontFamily="IBM Plex Mono, monospace">
              {t.metric}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function InteractiveEnterpriseAtlas() {
  const [selectedId, setSelectedId] = useState(ATLAS_TERRITORIES[0].id);
  const active = ATLAS_TERRITORIES.find((t) => t.id === selectedId) || ATLAS_TERRITORIES[0];

  return (
    <div className="ent-exhibit--porcelain" role="region" aria-label="Interactive Enterprise Territory Explorer">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Interactive Atlas · Select Territory</span>
          <h3 className="ent-exhibit-title">{active.name}</h3>
        </div>
        <span className="ent-tag">{active.metric}</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.25rem" }} role="tablist" aria-label="Atlas Territories">
        {ATLAS_TERRITORIES.map((t) => {
          const isSelected = t.id === selectedId;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(t.id)}
              style={{
                padding: "0.48rem 0.85rem",
                border: `1px solid ${isSelected ? "#185FA5" : "#DCE3EC"}`,
                background: isSelected ? "#185FA5" : "#FFFFFF",
                color: isSelected ? "#FFFFFF" : "#1F2937",
                fontSize: "0.84rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {t.name}
            </button>
          );
        })}
      </div>

      <p style={{ margin: "0 0 1rem", fontSize: "1rem", lineHeight: 1.6, color: "#1F2937" }}>
        {active.explanation}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
        {active.processes.map((p) => (
          <span key={p} className="ent-tag">
            {p}
          </span>
        ))}
      </div>

      <a
        href={active.href}
        style={{
          display: "inline-block",
          padding: "0.5rem 1rem",
          border: "1px solid #101828",
          color: "#101828",
          fontSize: "0.88rem",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        Explore {active.name} →
      </a>
    </div>
  );
}

const SIGNAL_RIPPLES = [
  {
    id: "delay",
    label: "Customer payment delayed",
    changed: "ENT-INV-9041 (₹1.42 Cr) moved 38 days past due.",
    domains: ["Revenue & Receivables", "Customer Credit", "Cash & Banking"],
    review: "Review credit hold on West Zone Distribution and align collections with sales.",
    caps: ["Customer-to-Cash", "Credit Management", "Collections"],
  },
  {
    id: "procurement",
    label: "Increased procurement commitment",
    changed: "PO-4410 expanded raw material intake by ₹0.54 Cr.",
    domains: ["Procurement & Payables", "Inventory & Warehouse", "Cash & Banking"],
    review: "Validate rate amendment and align 14-day vendor settlement schedule.",
    caps: ["Procure-to-Pay", "Accounts Payable", "Cash & Banking"],
  },
  {
    id: "inventory",
    label: "Slow-moving inventory",
    changed: "Pune Plant II alloy stock held > 75 days (₹2.10 Cr).",
    domains: ["Inventory & Warehouse", "Procurement & Payables", "Cash & Banking"],
    review: "Defer non-urgent replenishments until excess stock clears.",
    caps: ["Inventory Intelligence", "Warehouse", "Working Capital"],
  },
  {
    id: "bank",
    label: "Bank transaction requiring review",
    changed: "CLS-BNK-19 (₹0.46 Cr credit UTR) arrived via Email PDF without remittance advice.",
    domains: ["Cash & Banking", "Revenue & Receivables", "Financial Close"],
    review: "Match UTR against open invoices before period-end sign-off.",
    caps: ["Bank Reconciliation", "flowOne Connect", "Financial Close"],
  },
  {
    id: "gst",
    label: "GST reconciliation exception",
    changed: "16 purchase bills (₹16.40 L ITC) flagged in Books vs. GSTR-2B comparison.",
    domains: ["GST & Compliance", "Procurement & Payables", "Financial Close"],
    review: "Trigger supplier GSTR-1 follow-up and assess ITC deferral.",
    caps: ["GST & Compliance", "Document Intelligence", "Accounts Payable"],
  },
];

export function SignalPropagationAtlas() {
  const [signalId, setSignalId] = useState(SIGNAL_RIPPLES[0].id);
  const current = SIGNAL_RIPPLES.find((s) => s.id === signalId) || SIGNAL_RIPPLES[0];

  return (
    <div className="ent-exhibit" role="region" aria-label="Financial Signal Propagation Explorer">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Signal Propagation · Illustrative</span>
          <h4 className="ent-exhibit-title">One Signal Changes the Wider Business Picture</h4>
        </div>
        <span className="ent-tag ent-tag--violet">Downstream Impact</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.25rem" }} role="tablist" aria-label="Financial Signals">
        {SIGNAL_RIPPLES.map((s) => {
          const active = s.id === signalId;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSignalId(s.id)}
              style={{
                padding: "0.48rem 0.85rem",
                border: `1px solid ${active ? "#534AB7" : "#DCE3EC"}`,
                background: active ? "#534AB7" : "#FAFAFC",
                color: active ? "#FFFFFF" : "#1F2937",
                fontSize: "0.84rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      <div className="ent-table-wrap">
        <table className="ent-table">
          <tbody>
            <tr>
              <td style={{ fontWeight: 700, width: "220px" }}>What Changed</td>
              <td>{current.changed}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 700 }}>Affected Territories</td>
              <td>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {current.domains.map((d) => (
                    <span key={d} className="ent-tag">
                      {d}
                    </span>
                  ))}
                </div>
              </td>
            </tr>
            <tr>
              <td style={{ fontWeight: 700 }}>Requires Review</td>
              <td>{current.review}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 700 }}>Relevant Capabilities</td>
              <td>{current.caps.join(" · ")}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
