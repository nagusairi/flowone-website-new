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

const HERO_ATLAS_NODES = [
  {
    id: "rev-ar",
    cx: 85,
    cy: 112,
    code: "T-01",
    basin: "Commercial Basin",
    tone: "cobalt",
    labelOffset: { x: 16, y: -25 },
    links: ["credit", "cash-bank", "close"],
  },
  {
    id: "credit",
    cx: 345,
    cy: 84,
    code: "T-02",
    basin: "Commercial Basin",
    tone: "cobalt",
    labelOffset: { x: 16, y: -25 },
    links: ["rev-ar", "inv-wh", "gov"],
  },
  {
    id: "inv-wh",
    cx: 295,
    cy: 204,
    code: "T-03",
    basin: "Commercial Basin",
    tone: "cobalt",
    labelOffset: { x: 16, y: -25 },
    links: ["credit", "proc-ap", "close"],
  },
  {
    id: "proc-ap",
    cx: 85,
    cy: 312,
    code: "T-04",
    basin: "Supply & Statutory",
    tone: "cobalt",
    labelOffset: { x: 16, y: -25 },
    links: ["inv-wh", "gst", "cash-bank"],
  },
  {
    id: "cash-bank",
    cx: 365,
    cy: 334,
    code: "T-05",
    basin: "Supply & Statutory",
    tone: "cobalt",
    labelOffset: { x: 16, y: -25 },
    links: ["rev-ar", "proc-ap", "close"],
  },
  {
    id: "gst",
    cx: 540,
    cy: 222,
    code: "T-06",
    basin: "Supply & Statutory",
    tone: "cobalt",
    labelOffset: { x: 16, y: -25 },
    links: ["proc-ap", "close", "gov"],
  },
  {
    id: "close",
    cx: 675,
    cy: 114,
    code: "T-07",
    basin: "Institutional Core",
    tone: "cobalt",
    labelOffset: { x: 16, y: -25 },
    links: ["rev-ar", "cash-bank", "gst", "gov"],
  },
  {
    id: "gov",
    cx: 855,
    cy: 320,
    code: "T-08",
    basin: "Intelligence Peak",
    tone: "violet",
    labelOffset: { x: -196, y: -25 },
    links: ["credit", "gst", "close"],
  },
] as const;

const HERO_ATLAS_PATHS = [
  { from: "rev-ar", to: "credit", d: "M 85 112 Q 210 64 345 84", tone: "cobalt" },
  { from: "rev-ar", to: "cash-bank", d: "M 85 112 C 165 215, 250 295, 365 334", tone: "cobalt" },
  { from: "credit", to: "inv-wh", d: "M 345 84 Q 332 148 295 204", tone: "cobalt" },
  { from: "inv-wh", to: "proc-ap", d: "M 295 204 Q 195 245 85 312", tone: "cobalt" },
  { from: "proc-ap", to: "cash-bank", d: "M 85 312 Q 225 358 365 334", tone: "cobalt" },
  { from: "proc-ap", to: "gst", d: "M 85 312 C 260 278, 415 244, 540 222", tone: "cobalt" },
  { from: "cash-bank", to: "close", d: "M 365 334 C 480 250, 580 175, 675 114", tone: "cobalt" },
  { from: "inv-wh", to: "close", d: "M 295 204 C 445 155, 560 124, 675 114", tone: "cobalt" },
  { from: "gst", to: "close", d: "M 540 222 Q 615 178 675 114", tone: "cobalt" },
  { from: "credit", to: "gov", d: "M 345 84 C 575 45, 815 145, 855 320", tone: "violet" },
  { from: "gst", to: "gov", d: "M 540 222 Q 705 288 855 320", tone: "violet" },
  { from: "close", to: "gov", d: "M 675 114 C 785 170, 845 245, 855 320", tone: "violet" },
] as const;

export function EnterpriseAtlasHeroDiagram({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [activeId, setActiveId] = useState<string>("gov");
  const activeTerritory = ATLAS_TERRITORIES.find((t) => t.id === activeId) || ATLAS_TERRITORIES[7];
  const activeNode = HERO_ATLAS_NODES.find((n) => n.id === activeId) || HERO_ATLAS_NODES[7];

  return (
    <div
      className="ent-exhibit"
      style={{ padding: "1.5rem", background: "#FFFFFF" }}
      role="region"
      aria-label="Enterprise Intelligence Atlas: 8 Connected Information Territories"
    >
      <div className="ent-exhibit-head" style={{ marginBottom: "1rem" }}>
        <div>
          <span className="ent-mono-label">Topographic Information Cartography · Interactive</span>
          <h3 className="ent-exhibit-title">Eight Interconnected Enterprise Territories</h3>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span className="ent-tag">{activeNode.code} · {activeNode.basin}</span>
          <span className="ent-tag ent-tag--violet">Atlas Overview</span>
        </div>
      </div>

      <div
        style={{
          border: "1px solid #DCE3EC",
          background: "linear-gradient(180deg, #FAFBFD 0%, #FFFFFF 100%)",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <svg
          viewBox="0 0 940 410"
          style={{ width: "100%", height: "auto", display: "block" }}
          role="img"
          aria-label="Interactive topographic information atlas connecting 8 enterprise financial and operational territories"
        >
          <defs>
            <pattern id="atlasSurveyGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#EEF2F6" strokeWidth="1" />
            </pattern>
            <radialGradient id="atlasBasinBlue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EAF3FC" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#EAF3FC" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="atlasPeakViolet" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F0EEFF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#F0EEFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Survey Grid */}
          <rect width="940" height="410" fill="url(#atlasSurveyGrid)" />

          {/* Regional Elevation Basins */}
          <ellipse cx="265" cy="145" rx="220" ry="125" fill="url(#atlasBasinBlue)" />
          <ellipse cx="385" cy="295" rx="240" ry="110" fill="url(#atlasBasinBlue)" />
          <ellipse cx="735" cy="215" rx="185" ry="150" fill="url(#atlasPeakViolet)" />

          {/* Organic Topographic Contour Rings */}
          <path
            d="M 70 165 C 70 60, 260 25, 420 55 C 580 85, 860 55, 880 205 C 895 335, 700 385, 470 375 C 240 365, 70 295, 70 165 Z"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="1"
          />
          <path
            d="M 118 175 C 125 90, 285 65, 430 92 C 570 118, 805 92, 825 215 C 840 310, 675 352, 465 342 C 265 332, 110 275, 118 175 Z"
            fill="none"
            stroke="#DCE3EC"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            d="M 555 215 C 555 115, 665 82, 765 112 C 855 138, 855 315, 755 338 C 655 362, 555 305, 555 215 Z"
            fill="none"
            stroke="#D6D3F5"
            strokeWidth="1.2"
          />
          <path
            d="M 615 218 C 615 148, 690 125, 755 148 C 815 170, 815 288, 745 305 C 675 320, 615 278, 615 218 Z"
            fill="none"
            stroke="#C7C2F0"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Cartographic Basin Labels */}
          <text x="64" y="42" fontSize="9.5" fill="#64748B" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.12em">
            ZONE I · COMMERCIAL &amp; WORKING CAPITAL
          </text>
          <text x="64" y="388" fontSize="9.5" fill="#64748B" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.12em">
            ZONE II · SUPPLY &amp; STATUTORY LEDGERS
          </text>
          <text x="652" y="42" fontSize="9.5" fill="#534AB7" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.12em">
            ZONE III · CORE &amp; INTELLIGENCE PEAK
          </text>

          {/* Curved Information Arteries */}
          {HERO_ATLAS_PATHS.map((p) => {
            const isConnected = p.from === activeId || p.to === activeId;
            const strokeColor = p.tone === "violet" ? "#534AB7" : "#185FA5";
            return (
              <g key={`${p.from}-${p.to}`}>
                <path
                  d={p.d}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isConnected ? 2.2 : 1.1}
                  strokeOpacity={isConnected ? 0.92 : 0.24}
                />
                {isConnected && !reducedMotion && (
                  <path
                    d={p.d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="2.4"
                    strokeDasharray="6 14"
                    strokeLinecap="round"
                  >
                    <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.8s" repeatCount="indefinite" />
                  </path>
                )}
              </g>
            );
          })}

          {/* Cartographic Territory Beacons + Editorial Callouts */}
          {HERO_ATLAS_NODES.map((node) => {
            const t = ATLAS_TERRITORIES.find((item) => item.id === node.id)!;
            const isActive = node.id === activeId;
            const isLinked = (activeNode.links as readonly string[]).includes(node.id);
            const accent = node.tone === "violet" ? "#534AB7" : "#185FA5";
            const lx = node.cx + node.labelOffset.x;
            const ly = node.cy + node.labelOffset.y;

            return (
              <g
                key={node.id}
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                style={{ cursor: "pointer" }}
                role="button"
                tabIndex={0}
                aria-label={`${t.name}: ${t.metric}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
              >
                {/* Beacon Halo */}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isActive ? 17 : isLinked ? 12 : 9}
                  fill={node.tone === "violet" ? "#F0EEFF" : "#EAF3FC"}
                  stroke={accent}
                  strokeOpacity={isActive ? 0.85 : isLinked ? 0.55 : 0.25}
                  strokeWidth={isActive ? 1.5 : 1}
                />
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isActive ? 5.5 : 4}
                  fill={isActive ? accent : "#FFFFFF"}
                  stroke={accent}
                  strokeWidth="1.8"
                />

                {/* Editorial Callout Plaque */}
                <g transform={`translate(${lx}, ${ly})`}>
                  <rect
                    x="0"
                    y="0"
                    width="180"
                    height="50"
                    rx="3"
                    fill={isActive ? (node.tone === "violet" ? "#F5F3FF" : "#F0F7FF") : "#FFFFFF"}
                    fillOpacity="0.96"
                    stroke={isActive ? accent : isLinked ? accent : "#CBD5E1"}
                    strokeWidth={isActive ? 1.6 : 1}
                  />
                  <text
                    x="10"
                    y="15"
                    fontSize="8.5"
                    fill={accent}
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="0.08em"
                  >
                    {node.code} · {t.metric}
                  </text>
                  <text
                    x="10"
                    y="34"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#101828"
                    fontFamily="Lorin, sans-serif"
                  >
                    {t.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Live Cartographic Field Note Bar */}
        <div
          style={{
            borderTop: "1px solid #DCE3EC",
            background: "#FAFBFD",
            padding: "0.95rem 1.25rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.85rem 1.5rem",
          }}
        >
          <div style={{ flex: "1 1 380px" }}>
            <span
              style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: "0.7rem",
                color: activeNode.tone === "violet" ? "#534AB7" : "#185FA5",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              {activeNode.code} · {activeTerritory.name} — {activeTerritory.metric}
            </span>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.9rem", color: "#1F2937", lineHeight: 1.5 }}>
              {activeTerritory.explanation}
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {activeTerritory.processes.map((proc) => (
              <span key={proc} className="ent-tag">
                {proc}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const COMPARATIVE_NODES = [
  { id: "sales", code: "01", label: "Sales & AR", sub: "Invoices · Ageing", x: 112, y: 82 },
  { id: "bank", code: "02", label: "Bank & Cash", sub: "Statements · Receipts", x: 330, y: 66 },
  { id: "gst", code: "03", label: "GST & GSTR-2B", sub: "ITC · Filings", x: 548, y: 82 },
  { id: "inv", code: "04", label: "Inventory", sub: "Plants · Depots", x: 190, y: 266 },
  { id: "ap", code: "05", label: "Suppliers & AP", sub: "POs · Vendor Bills", x: 470, y: 266 },
] as const;

const COMPARATIVE_LINKS = [
  "M 112 82 Q 220 52 330 66",
  "M 330 66 Q 440 52 548 82",
  "M 112 82 Q 138 180 190 266",
  "M 548 82 Q 522 180 470 266",
  "M 190 266 Q 330 295 470 266",
  "M 112 82 Q 220 135 330 168",
  "M 330 66 L 330 168",
  "M 548 82 Q 440 135 330 168",
  "M 190 266 Q 255 210 330 168",
  "M 470 266 Q 405 210 330 168",
] as const;

export function ComparativeTerritoryLandscape({ connected }: { connected: boolean }) {
  return (
    <div
      className="ent-exhibit"
      style={{ padding: "1.25rem", background: "#FFFFFF", border: "1px solid #DCE3EC" }}
      role="region"
      aria-label={connected ? "Connected Pathways Landscape" : "Isolated Territories Landscape"}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem",
          paddingBottom: "0.85rem",
          marginBottom: "0.85rem",
          borderBottom: "1px solid #EDF1F7",
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: "0.7rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        <span style={{ color: connected ? "#185FA5" : "#64748B", fontWeight: 700 }}>
          {connected ? "STATE // CONNECTED PATHWAYS" : "STATE // ISOLATED TERRITORIES"}
        </span>
        <span className={connected ? "ent-tag ent-tag--blue" : "ent-tag"}>
          {connected ? "Unified Financial Context" : "Manual Handoffs"}
        </span>
      </div>

      <div
        style={{
          border: "1px solid #E2E8F0",
          borderRadius: "4px",
          background: connected
            ? "linear-gradient(180deg, #FAFBFD 0%, #F4F8FD 100%)"
            : "linear-gradient(180deg, #FAFAFC 0%, #F5F5F7 100%)",
          overflow: "hidden",
        }}
      >
        <svg
          viewBox="0 0 660 336"
          style={{ width: "100%", height: "auto", display: "block" }}
          role="img"
          aria-label={
            connected
              ? "Five enterprise territories connected to a unified financial context core"
              : "Five enterprise territories operating in isolated silos without shared pathways"
          }
        >
          <defs>
            <pattern id="compSurveyGrid" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#E8EDF4" strokeWidth="0.9" />
            </pattern>
            <radialGradient id="compCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#534AB7" stopOpacity="0.18" />
              <stop offset="60%" stopColor="#185FA5" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="660" height="336" fill="url(#compSurveyGrid)" />

          {/* Topographic Elevation Rings */}
          <ellipse
            cx="330"
            cy="168"
            rx="275"
            ry="136"
            fill="none"
            stroke={connected ? "#DCE6F2" : "#E5E7EB"}
            strokeWidth="1"
          />
          <ellipse
            cx="330"
            cy="168"
            rx="190"
            ry="94"
            fill="none"
            stroke={connected ? "#D5D2F4" : "#E5E7EB"}
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {connected && <circle cx="330" cy="168" r="112" fill="url(#compCoreGlow)" />}

          {/* Pathways: Connected vs Severed Stubs */}
          {connected ? (
            <g>
              {COMPARATIVE_LINKS.map((d, idx) => (
                <g key={d}>
                  <path
                    d={d}
                    fill="none"
                    stroke={idx >= 5 ? "#534AB7" : "#185FA5"}
                    strokeWidth={idx >= 5 ? 1.8 : 1.5}
                    strokeOpacity="0.65"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={idx >= 5 ? "#534AB7" : "#185FA5"}
                    strokeWidth="2.1"
                    strokeDasharray="5 12"
                    strokeLinecap="round"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="34"
                      to="0"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </path>
                </g>
              ))}
            </g>
          ) : (
            <g>
              {/* Fractured stubs showing isolation */}
              <path d="M 185 82 L 222 82 M 248 66 L 268 66" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
              <path d="M 405 66 L 442 66 M 462 82 L 478 82" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
              <path d="M 122 124 L 138 158 M 162 204 L 176 230" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
              <path d="M 538 124 L 522 158 M 498 204 L 484 230" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
              <path d="M 272 266 L 310 266 M 350 266 L 388 266" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
            </g>
          )}

          {/* Central Nexus */}
          <g transform="translate(248, 142)">
            <rect
              x="0"
              y="0"
              width="164"
              height="52"
              rx="4"
              fill={connected ? "#F5F3FF" : "#FFFFFF"}
              stroke={connected ? "#534AB7" : "#CBD5E1"}
              strokeWidth={connected ? 1.6 : 1.1}
              strokeDasharray={connected ? undefined : "4 4"}
            />
            <text
              x="82"
              y="22"
              textAnchor="middle"
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.08em"
              fill={connected ? "#534AB7" : "#64748B"}
            >
              {connected ? "UNIFIED NEXUS" : "CONTEXT GAP"}
            </text>
            <text
              x="82"
              y="39"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="Lorin, sans-serif"
              fill={connected ? "#101828" : "#475467"}
            >
              {connected ? "Shared Financial Record" : "Manual Reconciliation"}
            </text>
          </g>

          {/* 5 Territory Stations */}
          {COMPARATIVE_NODES.map((n) => (
            <g key={n.id} transform={`translate(${n.x - 78}, ${n.y - 28})`}>
              <rect
                x="0"
                y="0"
                width="156"
                height="56"
                rx="3"
                fill="#FFFFFF"
                stroke={connected ? "#185FA5" : "#CBD5E1"}
                strokeWidth={connected ? 1.5 : 1.2}
                strokeDasharray={connected ? undefined : "4 3"}
              />
              <text
                x="12"
                y="18"
                fontSize="8.5"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="0.08em"
                fill={connected ? "#185FA5" : "#64748B"}
              >
                T-{n.code} · {connected ? "LINKED" : "ISOLATED"}
              </text>
              <text
                x="12"
                y="35"
                fontSize="12"
                fontWeight="700"
                fontFamily="Lorin, sans-serif"
                fill={connected ? "#101828" : "#374151"}
              >
                {n.label}
              </text>
              <text
                x="12"
                y="49"
                fontSize="9"
                fontFamily="IBM Plex Mono, monospace"
                fill="#64748B"
              >
                {n.sub}
              </text>
            </g>
          ))}
        </svg>

        <div
          style={{
            borderTop: "1px solid #E2E8F0",
            background: "#FFFFFF",
            padding: "0.75rem 1rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.75rem",
            flexWrap: "wrap",
            fontSize: "0.84rem",
            color: "#374151",
          }}
        >
          <span>
            {connected
              ? "Receivables, bank statements, GST, inventory, and payables share one traceable context."
              : "Teams export spreadsheets and reconcile discrepancies manually across disconnected tools."}
          </span>
          <span
            style={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: "0.72rem",
              color: connected ? "#185FA5" : "#64748B",
              fontWeight: 600,
            }}
          >
            {connected ? "5/5 TERRITORIES SYNCED" : "0/5 PATHWAYS ACTIVE"}
          </span>
        </div>
      </div>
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
