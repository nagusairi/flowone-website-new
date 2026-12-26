import { useState } from "react";
import "./enterprise-visuals.css";

export function GeometricTransformationSculpture({
  assembled = true,
}: {
  assembled?: boolean;
}) {
  const blocks = [
    { id: "c2c", label: "Customer-to-Cash", ax: 120, ay: 40, sx: 40, sy: 24, tone: "#185FA5" },
    { id: "ops", label: "Operations & Stock", ax: 320, ay: 40, sx: 390, sy: 20, tone: "#3B82F6" },
    { id: "gov", label: "Governance", ax: 120, ay: 125, sx: 50, sy: 145, tone: "#101828" },
    { id: "ai", label: "AI Intelligence", ax: 320, ay: 125, sx: 380, sy: 148, tone: "#534AB7" },
  ];

  return (
    <div className="ent-exhibit" role="region" aria-label="Geometric Enterprise Transformation Object">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Transformation Sculpture · Illustrative</span>
          <h3 className="ent-exhibit-title">
            {assembled ? "Coordinated Enterprise Structure" : "Separated Business Components"}
          </h3>
        </div>
        <span className="ent-tag">{assembled ? "Aligned" : "Separated"}</span>
      </div>

      <svg
        viewBox="0 0 600 225"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label={
          assembled
            ? "Four enterprise modules aligned into a coordinated structure"
            : "Four enterprise modules separated across disconnected workflows"
        }
      >
        {assembled && (
          <path
            d="M 210 75 L 320 75 M 210 160 L 320 160 M 210 75 L 210 160 M 410 75 L 410 160"
            stroke="#185FA5"
            strokeWidth="2"
          />
        )}

        {blocks.map((b) => {
          const x = assembled ? b.ax : b.sx;
          const y = assembled ? b.ay : b.sy;
          return (
            <g key={b.id} style={{ transition: "all 320ms ease" }}>
              <rect
                x={x}
                y={y}
                width="175"
                height="66"
                rx="4"
                fill="#FFFFFF"
                stroke={b.tone}
                strokeWidth="1.75"
              />
              <text
                x={x + 14}
                y={y + 38}
                fontSize="13"
                fontWeight="700"
                fill="#101828"
                fontFamily="Lorin, sans-serif"
              >
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function BeforeAfterContextTransformation() {
  const [state, setState] = useState<"before" | "after">("after");

  const records = [
    { name: "Customer Record", ref: "West Zone Distribution", status: state === "after" ? "Linked to Credit Limit" : "Isolated CRM Sheet" },
    { name: "Sales Transaction", ref: "SO-8841", status: state === "after" ? "Linked to ENT-INV-9041" : "Separate Order File" },
    { name: "Invoice & Receivable", ref: "ENT-INV-9041 · ₹1.42 Cr", status: state === "after" ? "Ageing & Priority Tracked" : "Manual Follow-up List" },
    { name: "Communication & Payment", ref: "WhatsApp + Email UTR", status: state === "after" ? "Attached to Receivable" : "Unlinked Chat Thread" },
  ];

  return (
    <div className="ent-exhibit--porcelain" role="region" aria-label="Before and After Connected Context Transformation">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Transformation 01 · Before &amp; After</span>
          <h3 className="ent-exhibit-title">From Disconnected Records to Connected Context</h3>
        </div>
        <div style={{ display: "flex", gap: "6px" }} role="tablist" aria-label="Before and After Context">
          <button
            type="button"
            role="tab"
            aria-selected={state === "before"}
            onClick={() => setState("before")}
            style={{
              padding: "0.45rem 0.85rem",
              border: `1px solid ${state === "before" ? "#101828" : "#DCE3EC"}`,
              background: state === "before" ? "#101828" : "#FFFFFF",
              color: state === "before" ? "#FFFFFF" : "#1F2937",
              fontSize: "0.84rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Before
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={state === "after"}
            onClick={() => setState("after")}
            style={{
              padding: "0.45rem 0.85rem",
              border: `1px solid ${state === "after" ? "#185FA5" : "#DCE3EC"}`,
              background: state === "after" ? "#185FA5" : "#FFFFFF",
              color: state === "after" ? "#FFFFFF" : "#1F2937",
              fontSize: "0.84rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            After
          </button>
        </div>
      </div>

      <div className="ent-table-wrap">
        <table className="ent-table">
          <thead>
            <tr>
              <th>Record Type</th>
              <th>Illustrative Reference</th>
              <th>Context State ({state === "after" ? "Connected" : "Separated"})</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.name}>
                <td style={{ fontWeight: 700 }}>{r.name}</td>
                <td style={{ fontFamily: '"IBM Plex Mono", monospace' }}>{r.ref}</td>
                <td>
                  <span className={`ent-tag ${state === "before" ? "ent-tag--amber" : ""}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
