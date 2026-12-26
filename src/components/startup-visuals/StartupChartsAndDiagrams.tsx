import { ILLUSTRATIVE_CASH_SUMMARY } from "../../data/illustrative-startup-data/startupDataset";
import "./startup-visuals.css";

interface FlowDiagramProps {
  reducedMotion?: boolean;
  activeStage?: "launch" | "grow" | "scale";
}

export function UnrestrictedFlowDiagram({ reducedMotion = false }: FlowDiagramProps) {
  const nodes = [
    { x: 90, y: 185, label: "Customers", sub: "SO-10482" },
    { x: 245, y: 115, label: "Invoices", sub: "INV-10482" },
    { x: 405, y: 195, label: "Receivables", sub: "₹14,20,000" },
    { x: 565, y: 110, label: "Expenses", sub: "PO-319 · ₹6.85L" },
    { x: 725, y: 190, label: "GST", sub: "42/43 Matched" },
    { x: 890, y: 105, label: "Cash Visibility", sub: "₹7,35,000 Net" },
  ];

  return (
    <div className="sv-diagram-frame">
      <svg
        viewBox="0 0 980 280"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="The Unrestricted Flow connecting Customers, Invoices, Receivables, Expenses, GST, and Cash visibility"
      >
        <defs>
          <linearGradient id="foUnrestrictedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#185FA5" />
            <stop offset="60%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#534AB7" />
          </linearGradient>
        </defs>

        {/* Subtle architectural grid lines */}
        <line x1="20" y1="70" x2="960" y2="70" stroke="#EEF2F7" strokeWidth="1" />
        <line x1="20" y1="145" x2="960" y2="145" stroke="#EEF2F7" strokeWidth="1" />
        <line x1="20" y1="220" x2="960" y2="220" stroke="#EEF2F7" strokeWidth="1" />

        {/* Ambient ribbon */}
        <path
          d="M 40 195 C 145 200, 175 110, 245 115 C 325 120, 335 195, 405 195 C 485 195, 495 110, 565 110 C 645 110, 650 190, 725 190 C 805 190, 820 105, 940 100"
          fill="none"
          stroke="#EAF3FC"
          strokeWidth="22"
          strokeLinecap="round"
        />

        {/* Primary pathway */}
        <path
          d="M 40 195 C 145 200, 175 110, 245 115 C 325 120, 335 195, 405 195 C 485 195, 495 110, 565 110 C 645 110, 650 190, 725 190 C 805 190, 820 105, 940 100"
          fill="none"
          stroke="url(#foUnrestrictedGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={reducedMotion ? undefined : "8 6"}
        >
          {!reducedMotion && (
            <animate
              attributeName="stroke-dashoffset"
              from="28"
              to="0"
              dur="2.4s"
              repeatCount="indefinite"
            />
          )}
        </path>

        {nodes.map((node, idx) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="10" fill="#FFFFFF" stroke="#185FA5" strokeWidth="3" />
            <circle cx={node.x} cy={node.y} r="4" fill={idx >= 4 ? "#534AB7" : "#185FA5"} />
            <rect
              x={node.x - 58}
              y={node.y > 150 ? node.y + 18 : node.y - 62}
              width="116"
              height="42"
              rx="8"
              fill="#FFFFFF"
              stroke="#DCE3EC"
            />
            <text
              x={node.x}
              y={node.y > 150 ? node.y + 36 : node.y - 44}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#101828"
              fontFamily="Lorin, sans-serif"
            >
              {node.label}
            </text>
            <text
              x={node.x}
              y={node.y > 150 ? node.y + 51 : node.y - 29}
              textAnchor="middle"
              fontSize="10"
              fill="#185FA5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
      <div className="sv-diagram-caption">
        Illustrative connected workflow pathway: Customers → Invoices → Receivables → Expenses → GST → Cash Visibility
      </div>
    </div>
  );
}

export function FragmentedComplexityDiagram() {
  const fragments = [
    { x: 40, y: 28, title: "Invoices", detail: "Manual follow-ups" },
    { x: 250, y: 18, title: "Purchase Records", detail: "Bill #882 unlinked" },
    { x: 460, y: 34, title: "Customer Threads", detail: "WhatsApp & Email" },
    { x: 70, y: 140, title: "GST Information", detail: "GSTR-2B gaps" },
    { x: 280, y: 148, title: "Bank Statements", detail: "PDFs across inboxes" },
    { x: 485, y: 138, title: "Expense Records", detail: "Delayed approvals" },
  ];

  return (
    <div className="sv-diagram-frame">
      <svg
        viewBox="0 0 680 230"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Disconnected operational records across invoices, purchase records, customer conversations, GST, bank statements, and expenses"
      >
        {/* Broken dashed paths */}
        <path
          d="M 130 78 L 250 55 M 370 55 L 460 72 M 160 155 L 280 175 M 400 175 L 485 162"
          stroke="#CBD5E1"
          strokeWidth="2"
          strokeDasharray="5 6"
        />
        <circle cx="200" cy="66" r="10" fill="#FFF7ED" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="200" y="70" textAnchor="middle" fontSize="11" fill="#B45309" fontWeight="700">
          !
        </text>
        <circle cx="330" cy="115" r="10" fill="#FFF7ED" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="330" y="119" textAnchor="middle" fontSize="11" fill="#B45309" fontWeight="700">
          !
        </text>

        {fragments.map((f) => (
          <g key={f.title}>
            <rect
              x={f.x}
              y={f.y}
              width="165"
              height="56"
              rx="10"
              fill="#FAFAFC"
              stroke="#DCE3EC"
            />
            <text
              x={f.x + 14}
              y={f.y + 24}
              fontSize="13"
              fontWeight="600"
              fill="#101828"
              fontFamily="Lorin, sans-serif"
            >
              {f.title}
            </text>
            <text
              x={f.x + 14}
              y={f.y + 42}
              fontSize="11"
              fill="#4B5563"
              fontFamily="IBM Plex Mono, monospace"
            >
              {f.detail}
            </text>
          </g>
        ))}
      </svg>
      <div className="sv-diagram-caption">
        Disconnected processes scatter context across files, messages, and spreadsheets.
      </div>
    </div>
  );
}

export function CashOutlookBarChart() {
  const maxVal = 450000;
  return (
    <div className="sv-diagram-frame">
      <svg
        viewBox="0 0 560 200"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Illustrative weekly expected receipts and upcoming payables chart"
      >
        <line x1="40" y1="155" x2="530" y2="155" stroke="#DCE3EC" strokeWidth="1.5" />
        {ILLUSTRATIVE_CASH_SUMMARY.cashSeries.map((wk, idx) => {
          const baseX = 75 + idx * 115;
          const rHeight = Math.round((wk.receipts / maxVal) * 110);
          const pHeight = Math.round((wk.payables / maxVal) * 110);
          return (
            <g key={wk.label}>
              <rect
                x={baseX}
                y={155 - rHeight}
                width="28"
                height={rHeight}
                rx="4"
                fill="#185FA5"
              />
              <rect
                x={baseX + 34}
                y={155 - pHeight}
                width="28"
                height={pHeight}
                rx="4"
                fill="#94A3B8"
              />
              <text
                x={baseX + 31}
                y="175"
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontFamily="IBM Plex Mono, monospace"
              >
                {wk.label}
              </text>
            </g>
          );
        })}
        <rect x="330" y="14" width="10" height="10" rx="2" fill="#185FA5" />
        <text x="346" y="23" fontSize="11" fill="#374151" fontFamily="Lorin, sans-serif">
          Expected Receipts
        </text>
        <rect x="445" y="14" width="10" height="10" rx="2" fill="#94A3B8" />
        <text x="461" y="23" fontSize="11" fill="#374151" fontFamily="Lorin, sans-serif">
          Payables
        </text>
      </svg>
    </div>
  );
}

export function IntegrationConvergenceDiagram({
  selectedId,
}: {
  selectedId?: string;
}) {
  const sources = [
    { id: "tally", y: 36, label: "Tally" },
    { id: "zoho", y: 74, label: "Zoho" },
    { id: "sap", y: 112, label: "SAP" },
    { id: "payg", y: 150, label: "PayG" },
    { id: "email", y: 188, label: "Email" },
    { id: "whatsapp", y: 226, label: "WhatsApp Business" },
  ];

  return (
    <div className="sv-diagram-frame">
      <svg
        viewBox="0 0 680 265"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Confirmed integrations converging into flowOne operational workflows"
      >
        {sources.map((src) => {
          const isSelected = selectedId === src.id;
          return (
            <g key={src.id}>
              <path
                d={`M 195 ${src.y} C 310 ${src.y}, 340 132, 455 132`}
                fill="none"
                stroke={isSelected ? "#185FA5" : "#CBD5E1"}
                strokeWidth={isSelected ? "3" : "1.75"}
              />
              <rect
                x="24"
                y={src.y - 14}
                width="170"
                height="28"
                rx="7"
                fill={isSelected ? "#EAF3FC" : "#FAFAFC"}
                stroke={isSelected ? "#185FA5" : "#DCE3EC"}
              />
              <text
                x="38"
                y={src.y + 4}
                fontSize="12"
                fontWeight={isSelected ? "600" : "500"}
                fill={isSelected ? "#185FA5" : "#1F2937"}
                fontFamily="Lorin, sans-serif"
              >
                {src.label}
              </text>
            </g>
          );
        })}

        <rect
          x="455"
          y="88"
          width="195"
          height="88"
          rx="12"
          fill="#FFFFFF"
          stroke="#185FA5"
          strokeWidth="2"
        />
        <text
          x="552"
          y="124"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill="#101828"
          fontFamily="Lorin, sans-serif"
        >
          flowOne Workflows
        </text>
        <text
          x="552"
          y="146"
          textAnchor="middle"
          fontSize="11"
          fill="#185FA5"
          fontFamily="IBM Plex Mono, monospace"
        >
          Coordinated Operations
        </text>
      </svg>
    </div>
  );
}
