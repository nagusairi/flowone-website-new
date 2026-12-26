import React from "react";

/**
 * Compact architectural monolith sculptural object for Enterprise Variation F Hero.
 * Matte porcelain planes, refined dimensional edges, and a subtle cobalt core.
 */
export const PrecisionMonolithHero: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`entf-monolith-wrap ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 460 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "auto", display: "block" }}
      >
        <defs>
          <linearGradient id="entfPorcelainFace" x1="80" y1="60" x2="360" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#FAFAFC" />
            <stop offset="100%" stopColor="#F0F4F8" />
          </linearGradient>
          <linearGradient id="entfPorcelainSide" x1="230" y1="120" x2="390" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5F5F7" />
            <stop offset="100%" stopColor="#E4E9F0" />
          </linearGradient>
          <linearGradient id="entfCobaltCore" x1="175" y1="130" x2="285" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#185FA5" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#185FA5" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#534AB7" stopOpacity="0.88" />
          </linearGradient>
          <radialGradient id="entfCoreHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#185FA5" stopOpacity="0.14" />
            <stop offset="60%" stopColor="#534AB7" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle ambient field */}
        <circle cx="230" cy="220" r="176" fill="url(#entfCoreHalo)" />

        {/* Architectural datum hairlines */}
        <line x1="48" y1="220" x2="412" y2="220" stroke="#DCE3EC" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="230" y1="36" x2="230" y2="404" stroke="#DCE3EC" strokeWidth="1" strokeDasharray="3 5" />

        {/* Base plinth shadow */}
        <polygon points="230,368 358,312 230,256 102,312" fill="#E8EEF5" fillOpacity="0.55" />

        {/* Lower architectural monolith slab */}
        <g className="entf-monolith-float-slow">
          <polygon
            points="230,236 352,290 230,344 108,290"
            fill="url(#entfPorcelainFace)"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />
          <polygon
            points="108,290 230,344 230,362 108,308"
            fill="#F5F5F7"
            stroke="#CBD5E1"
            strokeWidth="1.1"
          />
          <polygon
            points="230,344 352,290 352,308 230,362"
            fill="url(#entfPorcelainSide)"
            stroke="#CBD5E1"
            strokeWidth="1.1"
          />
        </g>

        {/* Central vertical cobalt core */}
        <g className="entf-monolith-core">
          <polygon
            points="230,134 268,151 268,274 230,291 192,274 192,151"
            fill="url(#entfCobaltCore)"
          />
          <polygon points="230,134 268,151 230,168 192,151" fill="#EAF3FC" fillOpacity="0.88" />
          <line x1="230" y1="168" x2="230" y2="291" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />
        </g>

        {/* Middle translucent precision frame */}
        <g className="entf-monolith-float-mid">
          <polygon
            points="230,164 336,211 230,258 124,211"
            fill="#FFFFFF"
            fillOpacity="0.78"
            stroke="#185FA5"
            strokeOpacity="0.38"
            strokeWidth="1.2"
          />
          <polygon
            points="124,211 230,258 230,268 124,221"
            fill="#EAF3FC"
            fillOpacity="0.72"
            stroke="#185FA5"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <polygon
            points="230,258 336,211 336,221 230,268"
            fill="#E0ECFA"
            fillOpacity="0.72"
            stroke="#185FA5"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
        </g>

        {/* Upper matte porcelain crown */}
        <g className="entf-monolith-float-top">
          <polygon
            points="230,86 318,125 230,164 142,125"
            fill="url(#entfPorcelainFace)"
            stroke="#101828"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <polygon
            points="142,125 230,164 230,178 142,139"
            fill="#FAFAFC"
            stroke="#101828"
            strokeOpacity="0.18"
            strokeWidth="1.1"
          />
          <polygon
            points="230,164 318,125 318,139 230,178"
            fill="#EEF2F6"
            stroke="#101828"
            strokeOpacity="0.18"
            strokeWidth="1.1"
          />
          {/* Subtle violet intelligence index dot */}
          <circle cx="230" cy="125" r="4" fill="#534AB7" />
          <circle cx="230" cy="125" r="9" stroke="#534AB7" strokeOpacity="0.28" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

/**
 * Operational Relationships Diagram for Variation F:
 * Clean architectural relationship matrix connecting Procurement, Inventory, Sales & Receivables,
 * Accounting & Compliance, and Executive Visibility without card clutter.
 */
export const OperationalRelationshipsDiagram: React.FC = () => {
  const nodes = [
    { id: "proc", x: 110, y: 120, code: "01", title: "Procurement & Payables", meta: "PO · GRN · Vendor Bills", tone: "slate" },
    { id: "inv", x: 370, y: 120, code: "02", title: "Inventory & Warehouse", meta: "Stock · Movements · Valuation", tone: "slate" },
    { id: "sales", x: 630, y: 120, code: "03", title: "Sales & Receivables", meta: "Orders · Invoices · Collections", tone: "cobalt" },
    { id: "acct", x: 240, y: 270, code: "04", title: "Accounting & GST", meta: "Reconciliation · Audit Trail", tone: "cobalt" },
    { id: "exec", x: 500, y: 270, code: "05", title: "Executive Visibility", meta: "Cash · Exceptions · Review", tone: "violet" },
  ] as const;

  return (
    <div className="entf-rel-diagram">
      <svg
        viewBox="0 0 740 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Operational relationships connecting procurement, inventory, sales, accounting, and executive visibility"
        style={{ width: "100%", height: "auto", display: "block" }}
      >
        {/* Connecting precision paths */}
        <path d="M 196 120 L 284 120" stroke="#185FA5" strokeWidth="1.5" strokeOpacity="0.45" />
        <path d="M 456 120 L 544 120" stroke="#185FA5" strokeWidth="1.5" strokeOpacity="0.65" />
        <path d="M 140 164 L 210 226" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
        <path d="M 370 164 L 270 226" stroke="#185FA5" strokeWidth="1.3" strokeOpacity="0.45" />
        <path d="M 600 164 L 530 226" stroke="#534AB7" strokeWidth="1.5" strokeOpacity="0.6" />
        <path d="M 326 270 L 414 270" stroke="#534AB7" strokeWidth="1.6" strokeOpacity="0.7" />

        {/* Node markers */}
        {nodes.map((n) => {
          const stroke =
            n.tone === "violet" ? "#534AB7" : n.tone === "cobalt" ? "#185FA5" : "#CBD5E1";
          const fill =
            n.tone === "violet" ? "#F0EEFF" : n.tone === "cobalt" ? "#EAF3FC" : "#FFFFFF";
          const codeColor =
            n.tone === "violet" ? "#534AB7" : n.tone === "cobalt" ? "#185FA5" : "#475467";

          return (
            <g key={n.id} transform={`translate(${n.x - 86}, ${n.y - 44})`}>
              <rect
                x="0"
                y="0"
                width="172"
                height="88"
                rx="2"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.2"
              />
              <text
                x="14"
                y="24"
                fill={codeColor}
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="0.1em"
              >
                {n.code}
              </text>
              <text
                x="14"
                y="46"
                fill="#101828"
                fontSize="13"
                fontWeight="600"
                fontFamily="Lorin, sans-serif"
              >
                {n.title}
              </text>
              <text
                x="14"
                y="67"
                fill="#475467"
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {n.meta}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
