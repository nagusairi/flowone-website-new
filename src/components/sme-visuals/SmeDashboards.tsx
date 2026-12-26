import { useState } from "react";
import {
  SME_BANK_RECON_ITEMS,
  SME_CLOSE_ITEMS,
  SME_COPILOT_SCENARIOS,
  SME_GST_RECORDS,
  SME_INVENTORY_ITEMS,
  SME_INVOICES,
  SME_META,
  SME_OVERVIEW_METRICS,
  SME_PAYABLES,
} from "../../data/illustrative-sme-data/smeDataset";
import { SmeReceivablesAgeingChart } from "./SmeDiagrams";
import "./sme-visuals.css";

type CommandTab = "overview" | "receivables" | "gst" | "inventory";

export function SmeWorkingCapitalCommandCentre() {
  const [tab, setTab] = useState<CommandTab>("overview");

  return (
    <div className="sme-card" role="region" aria-label="SME Working Capital Command Centre Simulation">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Working Capital Command Centre · Simulated</span>
          <h3 className="sme-card-title">{SME_META.companyName}</h3>
        </div>
        <span className="sme-pill-badge sme-pill-badge--violet">Interactive Simulation</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }} role="tablist" aria-label="Command Centre Views">
        {[
          { id: "overview", label: "Financial Overview" },
          { id: "receivables", label: "Receivables & Collections" },
          { id: "gst", label: "GST Reconciliation" },
          { id: "inventory", label: "Inventory Intelligence" },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id as CommandTab)}
              style={{
                padding: "6px 12px",
                borderRadius: "8px",
                border: `1px solid ${active ? "#185FA5" : "#DCE3EC"}`,
                background: active ? "#185FA5" : "#FAFAFC",
                color: active ? "#FFFFFF" : "#1F2937",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === "overview" && (
        <>
          <div className="sme-kpi-grid">
            <div className="sme-kpi">
              <div className="sme-kpi-label">Recorded Cash</div>
              <div className="sme-kpi-val" style={{ color: "#185FA5" }}>
                {SME_OVERVIEW_METRICS.cashPosition}
              </div>
            </div>
            <div className="sme-kpi">
              <div className="sme-kpi-label">Open Receivables</div>
              <div className="sme-kpi-val">{SME_OVERVIEW_METRICS.receivablesTotal}</div>
            </div>
            <div className="sme-kpi">
              <div className="sme-kpi-label">Upcoming Payables</div>
              <div className="sme-kpi-val" style={{ color: "#534AB7" }}>
                {SME_OVERVIEW_METRICS.upcomingPayables}
              </div>
            </div>
          </div>
          <div className="sme-rows">
            <div className="sme-row">
              <div>
                <div className="sme-row-title">Priority 1 · Overdue Collections</div>
                <div className="sme-row-sub">₹11,40,000 overdue across 2 key distributor accounts</div>
              </div>
              <span className="sme-pill-badge sme-pill-badge--amber">Review</span>
            </div>
            <div className="sme-row">
              <div>
                <div className="sme-row-title">Priority 2 · GSTR-2B Exceptions</div>
                <div className="sme-row-sub">{SME_OVERVIEW_METRICS.gstMatched} purchase bills matched · 4 flagged</div>
              </div>
              <span className="sme-pill-badge sme-pill-badge--violet">4 Exceptions</span>
            </div>
          </div>
        </>
      )}

      {tab === "receivables" && <SmeReceivablesAgeingChart />}

      {tab === "gst" && (
        <div className="sme-rows">
          {SME_GST_RECORDS.map((r) => (
            <div key={r.ref} className="sme-row">
              <div>
                <div className="sme-row-title">{r.ref}</div>
                <div className="sme-row-sub">
                  Books: {r.booksVal} · GSTR-2B: {r.gstr2bVal}
                </div>
              </div>
              <span
                className={`sme-pill-badge ${
                  r.state === "Matched" ? "" : "sme-pill-badge--amber"
                }`}
              >
                {r.state}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === "inventory" && (
        <div className="sme-rows">
          {SME_INVENTORY_ITEMS.map((item) => (
            <div key={item.sku} className="sme-row">
              <div>
                <div className="sme-row-title">
                  {item.sku} · {item.name}
                </div>
                <div className="sme-row-sub">
                  {item.warehouse} · {item.daysOnHand} on hand · Value {item.value}
                </div>
              </div>
              <span
                className={`sme-pill-badge ${
                  item.status === "Healthy" ? "" : "sme-pill-badge--amber"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="sme-foot-note">
        <span>{SME_META.disclaimer}</span>
        <span>Alongside Tally / Zoho / SAP</span>
      </div>
    </div>
  );
}

export function SmeCreditExposureCard() {
  return (
    <div className="sme-card">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Credit Management</span>
          <h4 className="sme-card-title">Customer Exposure vs. Limit</h4>
        </div>
        <span className="sme-pill-badge sme-pill-badge--violet">Policy Visibility</span>
      </div>
      <div className="sme-rows">
        {SME_INVOICES.slice(0, 2).map((inv) => (
          <div key={inv.id} className="sme-row">
            <div>
              <div className="sme-row-title">{inv.customer}</div>
              <div className="sme-row-sub">
                Exposure {inv.exposure} / Limit {inv.creditLimit}
              </div>
            </div>
            <span className="sme-pill-badge sme-pill-badge--amber">{inv.priority}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SmePayablesCard() {
  return (
    <div className="sme-card">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Accounts Payable</span>
          <h4 className="sme-card-title">Supplier Bills & GST Hold Status</h4>
        </div>
        <span className="sme-pill-badge">₹19,25,000 Total</span>
      </div>
      <div className="sme-rows">
        {SME_PAYABLES.map((bill) => (
          <div key={bill.id} className="sme-row">
            <div>
              <div className="sme-row-title">
                {bill.id} ({bill.poId}) · {bill.supplier}
              </div>
              <div className="sme-row-sub">
                Due {bill.dueDate} · {bill.gstState}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "13px", fontWeight: 700 }}>
                {bill.amount}
              </span>
              <span
                className={`sme-pill-badge ${
                  bill.approvalState.includes("Hold") ? "sme-pill-badge--amber" : "sme-pill-badge--neutral"
                }`}
              >
                {bill.approvalState}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SmeGstAndBankReconPanels() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
      <div className="sme-card">
        <div className="sme-card-head">
          <div>
            <span className="sme-kicker">GST Reconciliation · Books vs GSTR-2B</span>
            <h4 className="sme-card-title">118 / 122 Records Matched</h4>
          </div>
          <span className="sme-pill-badge sme-pill-badge--amber">4 Exceptions</span>
        </div>
        <div className="sme-rows">
          {SME_GST_RECORDS.map((r) => (
            <div key={r.ref} className="sme-row">
              <div>
                <div className="sme-row-title">{r.ref}</div>
                <div className="sme-row-sub">
                  Books: {r.booksVal} · GSTR-2B: {r.gstr2bVal}
                </div>
              </div>
              <span className={`sme-pill-badge ${r.state === "Matched" ? "" : "sme-pill-badge--amber"}`}>
                {r.state}
              </span>
            </div>
          ))}
        </div>
        <div className="sme-foot-note">
          <span>Exception review supports your tax team ahead of return filing.</span>
        </div>
      </div>

      <div className="sme-card">
        <div className="sme-card-head">
          <div>
            <span className="sme-kicker">Bank Reconciliation · Email & WhatsApp Intake</span>
            <h4 className="sme-card-title">AI-Assisted Statement Matching</h4>
          </div>
          <span className="sme-pill-badge">No Direct Bank Feed Required</span>
        </div>
        <div className="sme-rows">
          {SME_BANK_RECON_ITEMS.map((item) => (
            <div key={item.id} className="sme-row">
              <div>
                <div className="sme-row-title">
                  {item.narration} ({item.amount})
                </div>
                <div className="sme-row-sub">
                  {item.source} → {item.ref}
                </div>
              </div>
              <span
                className={`sme-pill-badge ${
                  item.state === "Needs Review" ? "sme-pill-badge--amber" : ""
                }`}
              >
                {item.state}
              </span>
            </div>
          ))}
        </div>
        <div className="sme-foot-note">
          <span>Statements received via Email PDF or WhatsApp Business; posting stays human-approved.</span>
        </div>
      </div>
    </div>
  );
}

export function SmeFinancialClosePanel() {
  return (
    <div className="sme-card">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Financial Close & Control · Illustrative</span>
          <h4 className="sme-card-title">Month-End Review Checklist</h4>
        </div>
        <span className="sme-pill-badge sme-pill-badge--violet">Controller Sign-Off</span>
      </div>
      <div className="sme-rows">
        {SME_CLOSE_ITEMS.map((row) => (
          <div key={row.item} className="sme-row">
            <div>
              <div className="sme-row-title">{row.item}</div>
              <div className="sme-row-sub">Owner: {row.owner}</div>
            </div>
            <span
              className={`sme-pill-badge ${
                row.status === "Completed" ? "" : "sme-pill-badge--amber"
              }`}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SmeCopilotSimulation() {
  const [selectedId, setSelectedId] = useState(SME_COPILOT_SCENARIOS[0].id);
  const current = SME_COPILOT_SCENARIOS.find((s) => s.id === selectedId) || SME_COPILOT_SCENARIOS[0];

  return (
    <div className="sme-card">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">flowOne Finance Copilot · Simulated SME Assistant</span>
          <h4 className="sme-card-title">Ask Operational Finance Questions</h4>
        </div>
        <span className="sme-pill-badge sme-pill-badge--violet">Simulated Response</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }} role="tablist" aria-label="SME Copilot Questions">
        {SME_COPILOT_SCENARIOS.map((sc) => {
          const active = sc.id === selectedId;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(sc.id)}
              style={{
                padding: "6px 12px",
                borderRadius: "8px",
                border: `1px solid ${active ? "#185FA5" : "#DCE3EC"}`,
                background: active ? "#185FA5" : "#FAFAFC",
                color: active ? "#FFFFFF" : "#1F2937",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {sc.question}
            </button>
          );
        })}
      </div>

      <div className="sme-kpi-grid">
        {current.metrics.map((m) => (
          <div key={m.label} className="sme-kpi">
            <div className="sme-kpi-label">{m.label}</div>
            <div className="sme-kpi-val" style={{ color: "#185FA5" }}>
              {m.value}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: "14px",
          borderRadius: "10px",
          background: "#F0EEFF",
          border: "1px solid #DCD7FE",
          marginBottom: "10px",
        }}
      >
        <div
          style={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontSize: "11px",
            textTransform: "uppercase",
            color: "#534AB7",
            marginBottom: "4px",
          }}
        >
          AI-Assisted Analysis · {current.tag}
        </div>
        <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.55, color: "#1F2937" }}>
          {current.analysis}
        </p>
      </div>

      <div className="sme-foot-note">
        <span>Suggested human review: {current.suggestedAction}</span>
        <span>{current.humanNote}</span>
      </div>
    </div>
  );
}
