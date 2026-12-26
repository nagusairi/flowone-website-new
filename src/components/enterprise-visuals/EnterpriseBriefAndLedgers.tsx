import { useState } from "react";
import {
  ENT_META,
  EXECUTIVE_BRIEF_TOPICS,
  GOVERNANCE_TRANSACTIONS,
} from "../../data/illustrative-enterprise-data/enterpriseDataset";
import "./enterprise-visuals.css";

export function EnterpriseGovernanceMatrix() {
  const [selectedTx, setSelectedTx] = useState(GOVERNANCE_TRANSACTIONS[0].id);
  const current =
    GOVERNANCE_TRANSACTIONS.find((t) => t.id === selectedTx) || GOVERNANCE_TRANSACTIONS[0];

  return (
    <div className="ent-exhibit" role="region" aria-label="Exhibit 03: Enterprise Governance & Approval Matrix">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Exhibit 03 · Governance Matrix</span>
          <h4 className="ent-exhibit-title">Transaction → Document → Workflow → Approval → Decision</h4>
        </div>
        <span className="ent-tag">Illustrative Control Flow</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }} role="tablist" aria-label="Governance Scenarios">
        {GOVERNANCE_TRANSACTIONS.map((tx) => {
          const active = tx.id === selectedTx;
          return (
            <button
              key={tx.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTx(tx.id)}
              style={{
                padding: "0.5rem 0.9rem",
                border: `1px solid ${active ? "#101828" : "#DCE3EC"}`,
                background: active ? "#101828" : "#FAFAFC",
                color: active ? "#FFFFFF" : "#1F2937",
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {tx.transaction}
            </button>
          );
        })}
      </div>

      <div className="ent-table-wrap">
        <table className="ent-table">
          <thead>
            <tr>
              <th>Stage</th>
              <th>Control Context</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 700 }}>01. Business Transaction</td>
              <td>{current.transaction}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 700 }}>02. Supporting Document</td>
              <td>{current.document}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 700 }}>03. Workflow Routing</td>
              <td>{current.workflow}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 700 }}>04. Approval Gate</td>
              <td>{current.approval}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 700 }}>05. Recorded Decision</td>
              <td>{current.decision}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function EnterpriseExecutiveBrief() {
  const [topicId, setTopicId] = useState(EXECUTIVE_BRIEF_TOPICS[0].id);
  const topic =
    EXECUTIVE_BRIEF_TOPICS.find((t) => t.id === topicId) || EXECUTIVE_BRIEF_TOPICS[0];

  return (
    <div className="ent-exhibit--porcelain" role="region" aria-label="Exhibit 04: Interactive Executive Brief">
      <div className="ent-exhibit-head">
        <div>
          <span className="ent-mono-label">Exhibit 04 · Interactive Executive Brief</span>
          <h3 className="ent-exhibit-title">{ENT_META.entityName}</h3>
        </div>
        <span className="ent-tag ent-tag--violet">Illustrative Simulation</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.25rem" }} role="tablist" aria-label="Executive Brief Topics">
        {EXECUTIVE_BRIEF_TOPICS.map((t) => {
          const active = t.id === topicId;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTopicId(t.id)}
              style={{
                padding: "0.55rem 1rem",
                border: `1px solid ${active ? "#185FA5" : "#DCE3EC"}`,
                background: active ? "#185FA5" : "#FFFFFF",
                color: active ? "#FFFFFF" : "#1F2937",
                fontSize: "0.88rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <p style={{ margin: "0 0 1.25rem", fontSize: "1.02rem", lineHeight: 1.65, color: "#101828" }}>
        {topic.summary}
      </p>

      <div className="ent-stat-strip">
        {topic.metrics.map((m) => (
          <div key={m.label} className="ent-stat-cell" style={{ paddingLeft: "0.75rem" }}>
            <div style={{ fontSize: "12px", color: "#4B5563" }}>{m.label}</div>
            <div className="ent-stat-val">{m.value}</div>
            <div style={{ fontSize: "11px", color: "#185FA5", fontFamily: '"IBM Plex Mono", monospace' }}>
              {m.note}
            </div>
          </div>
        ))}
      </div>

      <div className="ent-table-wrap" style={{ marginBottom: "1.25rem" }}>
        <table className="ent-table">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Unit / Entity</th>
              <th>Exception Context</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {topic.exceptions.map((ex) => (
              <tr key={ex.ref}>
                <td style={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 600 }}>{ex.ref}</td>
                <td>{ex.entity}</td>
                <td>{ex.detail}</td>
                <td>
                  <span className="ent-tag ent-tag--amber">{ex.state}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ borderTop: "1px solid #DCE3EC", paddingTop: "1rem" }}>
        <div className="ent-mono-label" style={{ marginBottom: "0.4rem" }}>
          Questions for Management Review
        </div>
        <ul style={{ margin: "0 0 1rem", paddingLeft: "1.2rem", lineHeight: 1.7, color: "#1F2937" }}>
          {topic.reviewQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
          {topic.capabilities.map((cap) => (
            <a
              key={cap.name}
              href={cap.href}
              style={{
                padding: "0.45rem 0.9rem",
                border: "1px solid #185FA5",
                color: "#185FA5",
                fontSize: "0.86rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {cap.name} →
            </a>
          ))}
        </div>
      </div>

      <p className="ent-note">{ENT_META.disclaimer}</p>
    </div>
  );
}

export function EnterpriseCloseAndGstLedgers() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
      <div className="ent-exhibit">
        <div className="ent-exhibit-head">
          <div>
            <span className="ent-mono-label">Exhibit 06A · Close & Reconciliation Ledger</span>
            <h4 className="ent-exhibit-title">Multi-Entity Close Readiness</h4>
          </div>
          <span className="ent-tag">94% Reviewed</span>
        </div>
        <div className="ent-table-wrap">
          <table className="ent-table">
            <thead>
              <tr>
                <th>Schedule</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Receivables & Credit Cut-off</td>
                <td><span className="ent-tag">Reviewed</span></td>
              </tr>
              <tr>
                <td>Email / WhatsApp Bank Statement Matching</td>
                <td><span className="ent-tag ent-tag--amber">14 Unresolved</span></td>
              </tr>
              <tr>
                <td>Inter-Unit Stock Reconciliation</td>
                <td><span className="ent-tag ent-tag--violet">Controller Queue</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="ent-exhibit">
        <div className="ent-exhibit-head">
          <div>
            <span className="ent-mono-label">Exhibit 06B · GST Exception Comparison</span>
            <h4 className="ent-exhibit-title">Purchase Register vs. GSTR-2B</h4>
          </div>
          <span className="ent-tag ent-tag--amber">16 Exceptions</span>
        </div>
        <div className="ent-table-wrap">
          <table className="ent-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Count</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Exact GSTR-2B Matches</td>
                <td style={{ fontFamily: '"IBM Plex Mono", monospace' }}>1,264</td>
                <td><span className="ent-tag">Verified</span></td>
              </tr>
              <tr>
                <td>Missing in GSTR-2B</td>
                <td style={{ fontFamily: '"IBM Plex Mono", monospace' }}>11</td>
                <td><span className="ent-tag ent-tag--amber">Vendor Follow-up</span></td>
              </tr>
              <tr>
                <td>Tax Classification Mismatch</td>
                <td style={{ fontFamily: '"IBM Plex Mono", monospace' }}>5</td>
                <td><span className="ent-tag ent-tag--amber">Tax Review</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
