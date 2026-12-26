import { ENTERPRISE_INTEGRATIONS } from "../../data/illustrative-enterprise-data/enterpriseDataset";
import "./enterprise-visuals.css";

export function ExecutiveSignalExhibit({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const signals = [
    { y: 36, label: "ERP & Subsidiary Ledgers", metric: "3 Entities" },
    { y: 88, label: "Receivables & Credit Policy", metric: "₹18.40 Cr Open" },
    { y: 140, label: "Procurement & Payables", metric: "₹11.20 Cr Queued" },
    { y: 192, label: "GST & Statement Intake", metric: "1,280 Bills" },
  ];

  return (
    <div className="ent-exhibit" role="region" aria-label="Exhibit 01: Operational Signals Converging into Executive Context">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Exhibit 01 · Strategic Overview</span>
          <h3 className="ent-exhibit-title">Operational Signals → Executive Financial Context</h3>
        </div>
        <span className="ent-tag">Illustrative Architecture</span>
      </div>

      <svg
        viewBox="0 0 860 230"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Operational signals from ERP ledgers, receivables, procurement, and GST converging into unified executive context"
      >
        <line x1="530" y1="20" x2="530" y2="210" stroke="#DCE3EC" strokeWidth="1" />
        {signals.map((sig) => (
          <g key={sig.label}>
            <path
              d={`M 365 ${sig.y + 18} C 435 ${sig.y + 18}, 455 115, 530 115`}
              fill="none"
              stroke="#185FA5"
              strokeWidth="1.75"
              strokeDasharray={reducedMotion ? undefined : "6 5"}
            >
              {!reducedMotion && (
                <animate attributeName="stroke-dashoffset" from="22" to="0" dur="2.5s" repeatCount="indefinite" />
              )}
            </path>
            <rect x="20" y={sig.y} width="345" height="36" fill="#FAFAFC" stroke="#DCE3EC" />
            <text x="32" y={sig.y + 22} fontSize="12" fontWeight="600" fill="#101828" fontFamily="Lorin, sans-serif">
              {sig.label}
            </text>
            <text x="352" y={sig.y + 22} textAnchor="end" fontSize="10.5" fill="#185FA5" fontFamily="IBM Plex Mono, monospace">
              {sig.metric}
            </text>
          </g>
        ))}

        <rect x="530" y="65" width="305" height="100" fill="#FFFFFF" stroke="#101828" strokeWidth="2" />
        <text x="550" y="96" fontSize="11" fill="#534AB7" fontFamily="IBM Plex Mono, monospace">
          UNIFIED FINANCE OPERATIONS
        </text>
        <text x="550" y="122" fontSize="16" fontWeight="700" fill="#101828" fontFamily="Lorin, sans-serif">
          Executive Control & Visibility
        </text>
        <text x="550" y="144" fontSize="11.5" fill="#374151" fontFamily="Lorin, sans-serif">
          Working Capital · Governance · AI Review
        </text>
      </svg>
    </div>
  );
}

export function DepartmentalFlowExhibit() {
  const depts = [
    { x: 20, y: 26, title: "Sales & Credit", note: "Orders & limits" },
    { x: 215, y: 26, title: "Procurement", note: "POs & vendor terms" },
    { x: 410, y: 26, title: "Warehouse", note: "GRN & stock ageing" },
    { x: 115, y: 122, title: "Finance & Tax", note: "GSTR-2B & close" },
    { x: 315, y: 122, title: "ERP / Accounting", note: "Core ledgers" },
  ];

  return (
    <div className="ent-exhibit--porcelain" role="region" aria-label="Exhibit 02: Cross-Department Information Movement">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Exhibit 02 · Information Flow</span>
          <h4 className="ent-exhibit-title">Where Handoffs Create Visibility Gaps</h4>
        </div>
        <span className="ent-tag ent-tag--amber">Annotated Flow</span>
      </div>

      <svg
        viewBox="0 0 600 198"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Annotated departmental information flow showing manual handoffs between Sales, Procurement, Warehouse, Finance, and ERP"
      >
        <line x1="170" y1="54" x2="215" y2="54" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="365" y1="54" x2="410" y2="54" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="190" y1="122" x2="190" y2="82" stroke="#185FA5" strokeWidth="1.5" />
        <line x1="390" y1="122" x2="390" y2="82" stroke="#185FA5" strokeWidth="1.5" />

        {depts.map((d) => (
          <g key={d.title}>
            <rect x={d.x} y={d.y} width="150" height="54" fill="#FFFFFF" stroke="#DCE3EC" />
            <text x={d.x + 12} y={d.y + 24} fontSize="12.5" fontWeight="700" fill="#101828" fontFamily="Lorin, sans-serif">
              {d.title}
            </text>
            <text x={d.x + 12} y={d.y + 42} fontSize="10.5" fill="#4B5563" fontFamily="IBM Plex Mono, monospace">
              {d.note}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function EnterpriseIntegrationExhibit() {
  return (
    <div className="ent-exhibit" role="region" aria-label="Exhibit 05: Enterprise Integration & Coexistence">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Exhibit 05 · Systems Coexistence</span>
          <h4 className="ent-exhibit-title">Extending Existing ERP & Communication Systems</h4>
        </div>
        <span className="ent-tag">Verified Integrations</span>
      </div>

      <div className="ent-table-wrap">
        <table className="ent-table">
          <thead>
            <tr>
              <th>System / Channel</th>
              <th>Domain</th>
              <th>Coexistence Scope</th>
            </tr>
          </thead>
          <tbody>
            {ENTERPRISE_INTEGRATIONS.map((item) => (
              <tr key={item.name}>
                <td style={{ fontWeight: 700, color: "#101828" }}>{item.name}</td>
                <td>
                  <span className="ent-tag">{item.category}</span>
                </td>
                <td>{item.scope}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="ent-note">
        Integration architecture, edition compatibility, and synchronization cadence are assessed
        during technical discovery. Bank reconciliation uses email or WhatsApp statement intake.
      </p>
    </div>
  );
}
