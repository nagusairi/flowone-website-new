import { SME_INTEGRATIONS, SME_RECEIVABLES_AGEING } from "../../data/illustrative-sme-data/smeDataset";
import "./sme-visuals.css";

export function SmeReceivablesAgeingChart() {
  return (
    <div className="sme-card sme-card--soft" role="region" aria-label="Illustrative Receivables Ageing Chart">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Receivables Ageing · Illustrative</span>
          <h4 className="sme-card-title">₹48,60,000 Open Receivables Breakdown</h4>
        </div>
        <span className="sme-pill-badge">4 Ageing Buckets</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {SME_RECEIVABLES_AGEING.map((b, i) => (
          <div key={b.bucket}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "13px",
                marginBottom: "4px",
              }}
            >
              <span style={{ fontWeight: 600 }}>{b.bucket}</span>
              <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "12px" }}>
                {b.formatted} ({b.pct}%)
              </span>
            </div>
            <div
              style={{
                width: "100%",
                height: "10px",
                borderRadius: "999px",
                background: "#EDF1F7",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${b.pct}%`,
                  height: "100%",
                  borderRadius: "999px",
                  background: i === 0 ? "#185FA5" : i === 1 ? "#3B82F6" : i === 2 ? "#534AB7" : "#D97706",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FinanceOpsArchitectureDiagram() {
  const nodes = [
    { x: 24, y: 30, title: "Procurement", sub: "PO-1904 · Requests", href: "/solutions/procure-to-pay/" },
    { x: 225, y: 30, title: "Supplier Bills & AP", sub: "BILL-4419 · ₹19.25L", href: "/solutions/accounts-payable/" },
    { x: 430, y: 30, title: "Inventory & Warehouse", sub: "₹34.50L Stock Value", href: "/solutions/inventory-intelligence/" },
    { x: 24, y: 150, title: "Customer Orders", sub: "SO-8841 · Credit Check", href: "/solutions/customer-to-cash/" },
    { x: 225, y: 150, title: "Receivables", sub: "₹48.60L Open", href: "/solutions/receivables/" },
    { x: 430, y: 150, title: "Cash Visibility", sub: "₹26.80L Recorded", href: "/solutions/cash-and-banking/" },
  ];

  return (
    <div className="sme-card" role="region" aria-label="Finance and Operations Architectural Diagram">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Operational Finance Architecture</span>
          <h4 className="sme-card-title">How Operational Decisions Connect to Cash</h4>
        </div>
        <span className="sme-pill-badge sme-pill-badge--violet">Connected Flow</span>
      </div>

      <svg
        viewBox="0 0 640 235"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Diagram connecting Procurement, Supplier Transactions, AP, Inventory, Customer Orders, Receivables, and Cash Visibility"
      >
        <path d="M 194 62 L 225 62 M 395 62 L 430 62" stroke="#185FA5" strokeWidth="2.5" />
        <path d="M 515 95 L 515 150" stroke="#534AB7" strokeWidth="2.5" strokeDasharray="5 4" />
        <path d="M 194 182 L 225 182 M 395 182 L 430 182" stroke="#185FA5" strokeWidth="2.5" />
        <path d="M 310 95 L 310 150" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />

        {nodes.map((n) => (
          <g key={n.title}>
            <rect
              x={n.x}
              y={n.y}
              width="170"
              height="65"
              rx="10"
              fill="#FAFAFC"
              stroke="#DCE3EC"
              strokeWidth="1.5"
            />
            <text
              x={n.x + 12}
              y={n.y + 27}
              fontSize="13"
              fontWeight="700"
              fill="#101828"
              fontFamily="Lorin, sans-serif"
            >
              {n.title}
            </text>
            <text
              x={n.x + 12}
              y={n.y + 46}
              fontSize="11"
              fill="#185FA5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {n.sub}
            </text>
          </g>
        ))}
      </svg>

      <div className="sme-foot-note">
        <span>Every purchase order, stock movement, and customer invoice updates working capital context.</span>
      </div>
    </div>
  );
}

export function SmeIntegrationDiagram({ selectedId }: { selectedId: string }) {
  return (
    <div className="sme-card" role="region" aria-label="SME Existing Systems Integration Architecture">
      <svg
        viewBox="0 0 640 250"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Tally, Zoho, SAP, PayG, Email, and WhatsApp Business connected to flowOne"
      >
        {SME_INTEGRATIONS.map((item, idx) => {
          const y = 30 + idx * 38;
          const active = item.id === selectedId;
          return (
            <g key={item.id}>
              <path
                d={`M 188 ${y} C 295 ${y}, 330 125, 430 125`}
                fill="none"
                stroke={active ? "#185FA5" : "#CBD5E1"}
                strokeWidth={active ? "3" : "1.75"}
              />
              <rect
                x="18"
                y={y - 14}
                width="170"
                height="28"
                rx="7"
                fill={active ? "#EAF3FC" : "#FAFAFC"}
                stroke={active ? "#185FA5" : "#DCE3EC"}
              />
              <text
                x="32"
                y={y + 4}
                fontSize="12"
                fontWeight={active ? "700" : "500"}
                fill={active ? "#185FA5" : "#1F2937"}
                fontFamily="Lorin, sans-serif"
              >
                {item.name}
              </text>
            </g>
          );
        })}

        <rect
          x="430"
          y="78"
          width="190"
          height="94"
          rx="14"
          fill="#FFFFFF"
          stroke="#185FA5"
          strokeWidth="2"
        />
        <text
          x="525"
          y="118"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill="#101828"
          fontFamily="Lorin, sans-serif"
        >
          flowOne SME Layer
        </text>
        <text
          x="525"
          y="140"
          textAnchor="middle"
          fontSize="11"
          fill="#185FA5"
          fontFamily="IBM Plex Mono, monospace"
        >
          Connected Control
        </text>
      </svg>
    </div>
  );
}
