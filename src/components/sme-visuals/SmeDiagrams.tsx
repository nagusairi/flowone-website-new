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

export function BusinessCurrentHeroDiagram({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <div className="sme-card" role="region" aria-label="The Business Current: Financial, Operational, and Information Pathways">
      <svg
        viewBox="0 0 980 290"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Three sculptural pathways representing Financial, Operational, and Information currents converging in flowOne"
      >
        <defs>
          <linearGradient id="smeBFinGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#185FA5" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="smeBOpsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#185FA5" />
          </linearGradient>
          <linearGradient id="smeBInfoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#534AB7" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>

        {/* Subtle horizon lines */}
        <line x1="20" y1="75" x2="960" y2="75" stroke="#EEF2F7" strokeWidth="1" />
        <line x1="20" y1="145" x2="960" y2="145" stroke="#EEF2F7" strokeWidth="1" />
        <line x1="20" y1="215" x2="960" y2="215" stroke="#EEF2F7" strokeWidth="1" />

        {/* Operational Current */}
        <path
          d="M 40 70 C 240 65, 360 130, 520 145 C 680 160, 780 95, 940 100"
          fill="none"
          stroke="#EAF3FC"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 40 70 C 240 65, 360 130, 520 145 C 680 160, 780 95, 940 100"
          fill="none"
          stroke="url(#smeBOpsGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={reducedMotion ? undefined : "7 6"}
        >
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" from="26" to="0" dur="2.8s" repeatCount="indefinite" />
          )}
        </path>

        {/* Financial Current */}
        <path
          d="M 40 145 C 220 145, 340 145, 520 145 C 700 145, 790 145, 940 145"
          fill="none"
          stroke="#DBEAFE"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M 40 145 C 220 145, 340 145, 520 145 C 700 145, 790 145, 940 145"
          fill="none"
          stroke="url(#smeBFinGrad)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={reducedMotion ? undefined : "9 6"}
        >
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" from="30" to="0" dur="2.2s" repeatCount="indefinite" />
          )}
        </path>

        {/* Information Current */}
        <path
          d="M 40 220 C 240 225, 360 160, 520 145 C 680 130, 780 195, 940 190"
          fill="none"
          stroke="#F0EEFF"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 40 220 C 240 225, 360 160, 520 145 C 680 130, 780 195, 940 190"
          fill="none"
          stroke="url(#smeBInfoGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={reducedMotion ? undefined : "7 6"}
        >
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" from="26" to="0" dur="2.6s" repeatCount="indefinite" />
          )}
        </path>

        {/* Left Labels */}
        <rect x="44" y="42" width="196" height="32" rx="8" fill="#FFFFFF" stroke="#CFE2F7" />
        <text x="58" y="62" fontSize="12" fontWeight="700" fill="#185FA5" fontFamily="Lorin, sans-serif">
          Operational Current · Stock & POs
        </text>

        <rect x="44" y="129" width="210" height="32" rx="8" fill="#FFFFFF" stroke="#185FA5" />
        <text x="58" y="149" fontSize="12" fontWeight="700" fill="#101828" fontFamily="Lorin, sans-serif">
          Financial Current · Receivables & Cash
        </text>

        <rect x="44" y="204" width="214" height="32" rx="8" fill="#FFFFFF" stroke="#DCD7FE" />
        <text x="58" y="224" fontSize="12" fontWeight="700" fill="#534AB7" fontFamily="Lorin, sans-serif">
          Information Current · GST & Copilot
        </text>

        {/* Convergence Node */}
        <circle cx="520" cy="145" r="26" fill="#FFFFFF" stroke="#185FA5" strokeWidth="3" />
        <circle cx="520" cy="145" r="10" fill="#534AB7" />
        <rect x="450" y="90" width="140" height="24" rx="6" fill="#101828" />
        <text x="520" y="106" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">
          flowOne Unified Core
        </text>

        {/* Right Outcome */}
        <rect x="744" y="124" width="196" height="42" rx="10" fill="#EAF3FC" stroke="#185FA5" />
        <text x="842" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101828" fontFamily="Lorin, sans-serif">
          Connected Working Capital
        </text>
        <text x="842" y="158" textAnchor="middle" fontSize="10" fill="#185FA5" fontFamily="IBM Plex Mono, monospace">
          ₹26.80L Cash · 118/122 GST
        </text>
      </svg>
      <div className="sme-foot-note">
        <span>Three currents — Financial, Operational, and Information — moving together without silos.</span>
      </div>
    </div>
  );
}

export function FlowBreaksDiagram() {
  const steps = [
    { x: 24, label: "Sales", sub: "SO-8841", broken: false },
    { x: 132, label: "Inventory", sub: "Stock Check", broken: false },
    { x: 240, label: "Invoice", sub: "INV-20418", broken: false },
    { x: 348, label: "Receivables", sub: "18d Overdue", broken: true },
    { x: 456, label: "Collections", sub: "WhatsApp Gap", broken: true },
    { x: 564, label: "Cash", sub: "Delayed View", broken: true },
  ];

  return (
    <div className="sme-card" role="region" aria-label="When the Flow Breaks Diagram">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Downstream Friction · Illustrative</span>
          <h4 className="sme-card-title">Where Currents Separate</h4>
        </div>
        <span className="sme-pill-badge sme-pill-badge--amber">3 Friction Points</span>
      </div>
      <svg
        viewBox="0 0 680 140"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Sales, Inventory, Invoice, Receivables, Collections, and Cash showing separation at Receivables"
      >
        <line x1="60" y1="62" x2="300" y2="62" stroke="#185FA5" strokeWidth="2.5" />
        <line x1="300" y1="62" x2="620" y2="62" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="5 5" />
        {steps.map((s) => (
          <g key={s.label}>
            <rect
              x={s.x}
              y={s.broken ? 40 : 32}
              width="92"
              height="60"
              rx="10"
              fill={s.broken ? "#FFFBEB" : "#FAFAFC"}
              stroke={s.broken ? "#F59E0B" : "#DCE3EC"}
              strokeWidth="1.5"
            />
            <text
              x={s.x + 46}
              y={s.broken ? 65 : 57}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#101828"
              fontFamily="Lorin, sans-serif"
            >
              {s.label}
            </text>
            <text
              x={s.x + 46}
              y={s.broken ? 82 : 74}
              textAnchor="middle"
              fontSize="10"
              fill={s.broken ? "#B45309" : "#185FA5"}
              fontFamily="IBM Plex Mono, monospace"
            >
              {s.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export const CONTROL_STACK_LAYERS = [
  {
    id: "ai-intelligence",
    number: "05",
    name: "AI Intelligence",
    summary: "AI assistance, forecasting and predictive insights.",
    fill: "#534AB7",
    text: "#FFFFFF",
    stroke: "#4338CA",
  },
  {
    id: "governance-control",
    number: "04",
    name: "Governance & Control",
    summary: "GST workflows, reconciliation, approvals and financial close.",
    fill: "#185FA5",
    text: "#FFFFFF",
    stroke: "#134D87",
  },
  {
    id: "connected-operations",
    number: "03",
    name: "Connected Operations",
    summary: "Procurement, suppliers, inventory and warehouse activities.",
    fill: "#CFE2F7",
    text: "#101828",
    stroke: "#93C5FD",
  },
  {
    id: "working-capital",
    number: "02",
    name: "Working Capital",
    summary: "Receivables, collections, credit, cash and payables.",
    fill: "#EAF3FC",
    text: "#101828",
    stroke: "#BFDBFE",
  },
  {
    id: "financial-foundation",
    number: "01",
    name: "Financial Foundation",
    summary: "Accounting, documents and reporting.",
    fill: "#F5F5F7",
    text: "#101828",
    stroke: "#DCE3EC",
  },
];

export function BusinessControlStackDiagram({
  selectedId = "governance-control",
  onSelect,
  assembled = false,
}: {
  selectedId?: string;
  onSelect?: (id: string) => void;
  assembled?: boolean;
}) {
  return (
    <div className="sme-card" role="region" aria-label="The Business Control Stack Five-Layer Architecture">
      <svg
        viewBox="0 0 540 310"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Five-layer Business Control Stack: Financial Foundation, Working Capital, Connected Operations, Governance and Control, and AI Intelligence"
      >
        {/* Vertical structural axis */}
        <line x1="270" y1="16" x2="270" y2="294" stroke="#534AB7" strokeWidth="1.5" strokeDasharray="4 4" />

        {CONTROL_STACK_LAYERS.map((layer, idx) => {
          const isSelected = layer.id === selectedId;
          const y = assembled ? 32 + idx * 46 : 20 + idx * 54;
          return (
            <g
              key={layer.id}
              role={onSelect ? "button" : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-pressed={onSelect ? isSelected : undefined}
              aria-label={`Layer ${layer.number}: ${layer.name}`}
              onClick={() => onSelect && onSelect(layer.id)}
              onKeyDown={(e) => {
                if (onSelect && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onSelect(layer.id);
                }
              }}
              style={{ cursor: onSelect ? "pointer" : "default" }}
            >
              <rect
                x={isSelected ? 52 : 64}
                y={y}
                width={isSelected ? 436 : 412}
                height="40"
                rx="6"
                fill={layer.fill}
                stroke={isSelected ? "#101828" : layer.stroke}
                strokeWidth={isSelected ? "2" : "1.25"}
              />
              <text
                x="84"
                y={y + 24}
                fontSize="11"
                fontWeight="700"
                fill={layer.text}
                fontFamily="IBM Plex Mono, monospace"
              >
                {layer.number}
              </text>
              <text
                x="118"
                y={y + 24}
                fontSize="13"
                fontWeight="700"
                fill={layer.text}
                fontFamily="Lorin, sans-serif"
              >
                {layer.name}
              </text>
              <text
                x="462"
                y={y + 24}
                textAnchor="end"
                fontSize="10"
                fill={layer.text}
                opacity="0.85"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isSelected ? "ACTIVE" : "LAYER"}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function FragmentedStructureDiagram() {
  const blocks = [
    { x: 24, y: 24, title: "Receivables", note: "Overdue follow-ups" },
    { x: 224, y: 24, title: "Bank Statements", note: "Email / WhatsApp PDFs" },
    { x: 424, y: 24, title: "GST Registers", note: "GSTR-2B exceptions" },
    { x: 114, y: 120, title: "Inventory", note: "Capital tied in stock" },
    { x: 334, y: 120, title: "Approvals & Chat", note: "Unlinked threads" },
  ];

  return (
    <div className="sme-card sme-card--soft" role="region" aria-label="Disconnected SME Business Components">
      <svg
        viewBox="0 0 610 198"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Separate business components with incomplete connections"
      >
        <line x1="184" y1="54" x2="224" y2="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="384" y1="54" x2="424" y2="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="194" y1="120" x2="290" y2="84" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="414" y1="120" x2="340" y2="84" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />

        {blocks.map((b) => (
          <g key={b.title}>
            <rect x={b.x} y={b.y} width="160" height="58" rx="6" fill="#FFFFFF" stroke="#DCE3EC" />
            <text x={b.x + 12} y={b.y + 25} fontSize="13" fontWeight="700" fill="#101828" fontFamily="Lorin, sans-serif">
              {b.title}
            </text>
            <text x={b.x + 12} y={b.y + 43} fontSize="10.5" fill="#4B5563" fontFamily="IBM Plex Mono, monospace">
              {b.note}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function WorkingCapitalPathwayDiagram({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const nodes = [
    { x: 36, y: 80, title: "Suppliers", sub: "PO · ₹4,00,000" },
    { x: 204, y: 40, title: "Inventory", sub: "Stock Intake" },
    { x: 372, y: 80, title: "Customers", sub: "Credit Sale" },
    { x: 540, y: 40, title: "Invoices", sub: "₹5,00,000 AR" },
    { x: 708, y: 80, title: "Cash", sub: "Reconciled" },
  ];

  return (
    <div className="sme-card" role="region" aria-label="Working Capital Pathway: Suppliers, Inventory, Customers, Invoices, Cash">
      <svg
        viewBox="0 0 880 185"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Animated working capital pathway moving through Suppliers, Inventory, Customers, Invoices, and Cash"
      >
        <path
          d="M 106 108 C 160 108, 220 68, 274 68 C 330 68, 390 108, 442 108 C 500 108, 560 68, 610 68 C 665 68, 725 108, 778 108"
          fill="none"
          stroke="#EAF3FC"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 106 108 C 160 108, 220 68, 274 68 C 330 68, 390 108, 442 108 C 500 108, 560 68, 610 68 C 665 68, 725 108, 778 108"
          fill="none"
          stroke="#185FA5"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={reducedMotion ? undefined : "8 6"}
        >
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" from="28" to="0" dur="2.4s" repeatCount="indefinite" />
          )}
        </path>

        {nodes.map((n, idx) => (
          <g key={n.title}>
            <rect
              x={n.x}
              y={n.y}
              width="136"
              height="56"
              rx="10"
              fill="#FFFFFF"
              stroke={idx === 4 ? "#534AB7" : "#185FA5"}
              strokeWidth="1.75"
            />
            <text x={n.x + 14} y={n.y + 24} fontSize="13" fontWeight="700" fill="#101828" fontFamily="Lorin, sans-serif">
              {n.title}
            </text>
            <text x={n.x + 14} y={n.y + 42} fontSize="10.5" fill={idx === 4 ? "#534AB7" : "#185FA5"} fontFamily="IBM Plex Mono, monospace">
              {n.sub}
            </text>
          </g>
        ))}
      </svg>
      <div className="sme-foot-note">
        <span>Simplified illustrative transaction (excludes GST and overheads).</span>
      </div>
    </div>
  );
}

export function ConnectedBusinessLandscapeDiagram({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const platforms = [
    { x: 30, y: 28, title: "Sales & Receivables", metric: "₹48.60L Open", tone: "#185FA5" },
    { x: 225, y: 28, title: "Collections", metric: "18d Priority", tone: "#185FA5" },
    { x: 420, y: 28, title: "Credit Management", metric: "Exposure Guard", tone: "#185FA5" },
    { x: 615, y: 28, title: "Procurement", metric: "PO-1904", tone: "#3B82F6" },
    { x: 30, y: 158, title: "Inventory & Warehouse", metric: "₹34.50L Stock", tone: "#3B82F6" },
    { x: 225, y: 158, title: "Cash & Banking", metric: "₹26.80L Cash", tone: "#185FA5" },
    { x: 420, y: 158, title: "GST & Compliance", metric: "118/122 Matched", tone: "#185FA5" },
    { x: 615, y: 158, title: "Financial Intelligence", metric: "Copilot Signals", tone: "#534AB7" },
  ];

  return (
    <div className="sme-card" role="region" aria-label="The Connected Business Landscape: 8 Architectural Platforms">
      <svg
        viewBox="0 0 800 245"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Eight architectural business platforms connected by cobalt and violet pathways"
      >
        <path
          d="M 110 88 L 110 122 L 700 122 M 305 88 L 305 158 M 500 88 L 500 158 M 695 88 L 695 158 M 110 122 L 110 158"
          fill="none"
          stroke="#185FA5"
          strokeWidth="2"
          strokeDasharray={reducedMotion ? undefined : "6 5"}
        >
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" from="22" to="0" dur="2.6s" repeatCount="indefinite" />
          )}
        </path>

        {platforms.map((p) => (
          <g key={p.title}>
            <rect x={p.x} y={p.y} width="160" height="60" rx="8" fill="#FFFFFF" stroke={p.tone} strokeWidth="1.5" />
            <text x={p.x + 12} y={p.y + 25} fontSize="12" fontWeight="700" fill="#101828" fontFamily="Lorin, sans-serif">
              {p.title}
            </text>
            <text x={p.x + 12} y={p.y + 44} fontSize="10.5" fill={p.tone} fontFamily="IBM Plex Mono, monospace">
              {p.metric}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function SilosToConnectedDiagram({ connected = true }: { connected?: boolean }) {
  const islands = [
    { x: 30, y: 30, title: "Sales & AR" },
    { x: 250, y: 30, title: "Bank & Cash" },
    { x: 470, y: 30, title: "GST & GSTR-2B" },
    { x: 140, y: 132, title: "Inventory" },
    { x: 360, y: 132, title: "Suppliers & AP" },
  ];

  return (
    <div className="sme-card" role="region" aria-label="Silos to Connected Operating Landscape Transformation">
      <svg
        viewBox="0 0 640 210"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label={connected ? "Connected operating landscape" : "Disconnected operational islands"}
      >
        {connected ? (
          <path
            d="M 100 58 L 320 58 L 540 58 M 210 158 L 430 158 M 100 58 L 210 158 M 320 58 L 210 158 M 320 58 L 430 158 M 540 58 L 430 158"
            fill="none"
            stroke="#185FA5"
            strokeWidth="2.5"
          />
        ) : (
          <path
            d="M 175 58 L 245 58 M 395 58 L 465 58"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
        )}

        {islands.map((isl) => (
          <g key={isl.title}>
            <rect
              x={isl.x}
              y={isl.y}
              width="145"
              height="54"
              rx="8"
              fill={connected ? "#EAF3FC" : "#FAFAFC"}
              stroke={connected ? "#185FA5" : "#DCE3EC"}
              strokeWidth="1.5"
            />
            <text
              x={isl.x + 72}
              y={isl.y + 32}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              fill={connected ? "#185FA5" : "#374151"}
              fontFamily="Lorin, sans-serif"
            >
              {isl.title}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
