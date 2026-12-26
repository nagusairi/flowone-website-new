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

export function CashConversionCycleSimulator() {
  const [dio, setDio] = useState(45);
  const [dso, setDso] = useState(52);
  const [dpo, setDpo] = useState(32);

  const ccc = dio + dso - dpo;

  const handleReset = () => {
    setDio(45);
    setDso(52);
    setDpo(32);
  };

  return (
    <div className="sme-card" role="region" aria-label="Educational Cash Conversion Cycle Simulator">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Educational Simulator · Local Only</span>
          <h4 className="sme-card-title">Cash Conversion Cycle: DIO + DSO − DPO</h4>
        </div>
        <button
          type="button"
          onClick={handleReset}
          style={{
            padding: "5px 12px",
            borderRadius: "8px",
            border: "1px solid #DCE3EC",
            background: "#FAFAFC",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>

      <div className="sme-kpi-grid">
        <label className="sme-kpi" style={{ display: "block" }}>
          <div className="sme-kpi-label">DIO (Days Inventory)</div>
          <input
            type="number"
            min={0}
            max={365}
            value={dio}
            onChange={(e) => setDio(Math.max(0, Number(e.target.value) || 0))}
            aria-label="Days Inventory Outstanding"
            style={{
              width: "100%",
              padding: "6px 8px",
              borderRadius: "6px",
              border: "1px solid #CBD5E1",
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: "15px",
              fontWeight: 700,
            }}
          />
        </label>

        <label className="sme-kpi" style={{ display: "block" }}>
          <div className="sme-kpi-label">DSO (Days Sales Outstanding)</div>
          <input
            type="number"
            min={0}
            max={365}
            value={dso}
            onChange={(e) => setDso(Math.max(0, Number(e.target.value) || 0))}
            aria-label="Days Sales Outstanding"
            style={{
              width: "100%",
              padding: "6px 8px",
              borderRadius: "6px",
              border: "1px solid #CBD5E1",
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: "15px",
              fontWeight: 700,
            }}
          />
        </label>

        <label className="sme-kpi" style={{ display: "block" }}>
          <div className="sme-kpi-label">DPO (Days Payable)</div>
          <input
            type="number"
            min={0}
            max={365}
            value={dpo}
            onChange={(e) => setDpo(Math.max(0, Number(e.target.value) || 0))}
            aria-label="Days Payable Outstanding"
            style={{
              width: "100%",
              padding: "6px 8px",
              borderRadius: "6px",
              border: "1px solid #CBD5E1",
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: "15px",
              fontWeight: 700,
            }}
          />
        </label>
      </div>

      <div
        style={{
          padding: "14px 16px",
          borderRadius: "10px",
          background: ccc >= 0 ? "#EAF3FC" : "#F0EEFF",
          border: `1px solid ${ccc >= 0 ? "#CFE2F7" : "#DCD7FE"}`,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
        }}
      >
        <div>
          <div style={{ fontSize: "12px", color: "#374151" }}>Calculated Cash Conversion Cycle</div>
          <div
            style={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: "24px",
              fontWeight: 700,
              color: ccc >= 0 ? "#185FA5" : "#534AB7",
            }}
          >
            {ccc} days
          </div>
        </div>
        <p style={{ margin: 0, maxWidth: "420px", fontSize: "13px", lineHeight: 1.5, color: "#1F2937" }}>
          {ccc >= 0
            ? "Positive CCC: working capital is tied up for this many days between paying suppliers and collecting from customers."
            : "Negative CCC: customer collections arrive before supplier payment terms mature."}
        </p>
      </div>

      <div className="sme-foot-note">
        <span>Educational illustration only — all inputs stay local in your browser.</span>
      </div>
    </div>
  );
}

export function SmeFinancialCommandCentre5Tab() {
  const [tab, setTab] = useState<"overview" | "receivables" | "gst" | "inventory" | "bank">("overview");

  return (
    <div className="sme-card" role="region" aria-label="SME Financial Command Centre Simulation">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">SME Financial Command Centre · Illustrative Simulation</span>
          <h3 className="sme-card-title">{SME_META.companyName}</h3>
        </div>
        <span className="sme-pill-badge sme-pill-badge--violet">No Sign-In Required</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }} role="tablist" aria-label="Command Centre 5 Views">
        {[
          { id: "overview", label: "Financial Overview" },
          { id: "receivables", label: "Receivables" },
          { id: "gst", label: "GST Reconciliation" },
          { id: "inventory", label: "Inventory Intelligence" },
          { id: "bank", label: "Bank Reconciliation" },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id as typeof tab)}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: `1px solid ${active ? "#185FA5" : "#DCE3EC"}`,
                background: active ? "#185FA5" : "#FAFAFC",
                color: active ? "#FFFFFF" : "#1F2937",
                fontSize: "12.5px",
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
        <div className="sme-kpi-grid">
          <div className="sme-kpi">
            <div className="sme-kpi-label">Outstanding Receivables</div>
            <div className="sme-kpi-val" style={{ color: "#185FA5" }}>{SME_OVERVIEW_METRICS.receivablesTotal}</div>
          </div>
          <div className="sme-kpi">
            <div className="sme-kpi-label">Overdue Balances</div>
            <div className="sme-kpi-val" style={{ color: "#B45309" }}>{SME_OVERVIEW_METRICS.overdueTotal}</div>
          </div>
          <div className="sme-kpi">
            <div className="sme-kpi-label">Upcoming Payables</div>
            <div className="sme-kpi-val" style={{ color: "#534AB7" }}>{SME_OVERVIEW_METRICS.upcomingPayables}</div>
          </div>
        </div>
      )}

      {tab === "receivables" && <SmeReceivablesAgeingChart />}

      {tab === "gst" && (
        <div className="sme-rows">
          {SME_GST_RECORDS.map((r) => (
            <div key={r.ref} className="sme-row">
              <div>
                <div className="sme-row-title">{r.ref}</div>
                <div className="sme-row-sub">Books: {r.booksVal} · GSTR-2B: {r.gstr2bVal}</div>
              </div>
              <span className={`sme-pill-badge ${r.state === "Matched" ? "" : "sme-pill-badge--amber"}`}>{r.state}</span>
            </div>
          ))}
        </div>
      )}

      {tab === "inventory" && (
        <div className="sme-rows">
          {SME_INVENTORY_ITEMS.map((item) => (
            <div key={item.sku} className="sme-row">
              <div>
                <div className="sme-row-title">{item.sku} · {item.name}</div>
                <div className="sme-row-sub">{item.warehouse} · {item.daysOnHand} · {item.value}</div>
              </div>
              <span className={`sme-pill-badge ${item.status === "Healthy" ? "" : "sme-pill-badge--amber"}`}>{item.status}</span>
            </div>
          ))}
        </div>
      )}

      {tab === "bank" && (
        <div className="sme-rows">
          {SME_BANK_RECON_ITEMS.map((b) => (
            <div key={b.id} className="sme-row">
              <div>
                <div className="sme-row-title">{b.narration} ({b.amount})</div>
                <div className="sme-row-sub">{b.source} → {b.ref}</div>
              </div>
              <span className={`sme-pill-badge ${b.state === "Needs Review" ? "sme-pill-badge--amber" : ""}`}>{b.state}</span>
            </div>
          ))}
        </div>
      )}

      <div className="sme-foot-note">
        <span>{SME_META.disclaimer}</span>
        <span>All actions remain human-approved</span>
      </div>
    </div>
  );
}

export function DsoSensitivitySimulator() {
  const [annualSalesCr, setAnnualSalesCr] = useState(50);
  const [currentDso, setCurrentDso] = useState(55);
  const [altDso, setAltDso] = useState(42);

  const currentAvgRecCr = (annualSalesCr * currentDso) / 365;
  const altAvgRecCr = (annualSalesCr * altDso) / 365;
  const diffCr = currentAvgRecCr - altAvgRecCr;

  const handleReset = () => {
    setAnnualSalesCr(50);
    setCurrentDso(55);
    setAltDso(42);
  };

  return (
    <div className="sme-card" role="region" aria-label="Educational DSO Sensitivity Simulator">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Educational Simulator · Local Only</span>
          <h4 className="sme-card-title">DSO Sensitivity: (Sales × DSO) ÷ 365</h4>
        </div>
        <button
          type="button"
          onClick={handleReset}
          style={{
            padding: "5px 12px",
            borderRadius: "8px",
            border: "1px solid #DCE3EC",
            background: "#FAFAFC",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>

      <div className="sme-kpi-grid">
        <label className="sme-kpi" style={{ display: "block" }}>
          <div className="sme-kpi-label">Annual Credit Sales (₹ Cr)</div>
          <input
            type="number"
            min={1}
            max={5000}
            value={annualSalesCr}
            onChange={(e) => setAnnualSalesCr(Math.max(1, Number(e.target.value) || 1))}
            aria-label="Annual Credit Sales in Crores"
            style={{ width: "100%", padding: "6px 8px", borderRadius: "6px", border: "1px solid #CBD5E1", fontFamily: '"IBM Plex Mono", monospace', fontSize: "15px", fontWeight: 700 }}
          />
        </label>
        <label className="sme-kpi" style={{ display: "block" }}>
          <div className="sme-kpi-label">Current DSO (Days)</div>
          <input
            type="number"
            min={0}
            max={365}
            value={currentDso}
            onChange={(e) => setCurrentDso(Math.max(0, Number(e.target.value) || 0))}
            aria-label="Current DSO"
            style={{ width: "100%", padding: "6px 8px", borderRadius: "6px", border: "1px solid #CBD5E1", fontFamily: '"IBM Plex Mono", monospace', fontSize: "15px", fontWeight: 700 }}
          />
        </label>
        <label className="sme-kpi" style={{ display: "block" }}>
          <div className="sme-kpi-label">Alternative DSO (Days)</div>
          <input
            type="number"
            min={0}
            max={365}
            value={altDso}
            onChange={(e) => setAltDso(Math.max(0, Number(e.target.value) || 0))}
            aria-label="Alternative DSO"
            style={{ width: "100%", padding: "6px 8px", borderRadius: "6px", border: "1px solid #CBD5E1", fontFamily: '"IBM Plex Mono", monospace', fontSize: "15px", fontWeight: 700 }}
          />
        </label>
      </div>

      <div style={{ padding: "14px 16px", borderRadius: "10px", background: "#EAF3FC", border: "1px solid #CFE2F7", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "10px" }}>
        <div>
          <div style={{ fontSize: "12px", color: "#374151" }}>Estimated Average Receivables Difference</div>
          <div style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "22px", fontWeight: 700, color: "#185FA5" }}>
            ₹{Math.abs(diffCr).toFixed(2)} Cr {diffCr >= 0 ? "lower" : "higher"}
          </div>
        </div>
        <div style={{ fontSize: "12.5px", color: "#1F2937", maxWidth: "340px", lineHeight: 1.5 }}>
          Current: ₹{currentAvgRecCr.toFixed(2)} Cr vs Alternative: ₹{altAvgRecCr.toFixed(2)} Cr.
          Assumes stable annual credit sales; does not guarantee cash recovery.
        </div>
      </div>
    </div>
  );
}

export function SmeExceptionCentre() {
  const [cat, setCat] = useState<"receivables" | "gst" | "bank" | "suppliers">("receivables");

  const data = {
    receivables: {
      title: "Overdue & Disputed Receivables",
      context: "INV-20418 (₹6,80,000, 18 days past due) has a partial ₹4,00,000 receipt awaiting allocation.",
      action: "Review partial payment UTR and send balance reminder via WhatsApp Business.",
      rows: SME_INVOICES.slice(0, 2).map((i) => ({ ref: `${i.id} · ${i.customer}`, sub: i.dueStatus, val: i.amount, badge: i.priority })),
    },
    gst: {
      title: "Books vs GSTR-2B Variances",
      context: "4 of 122 purchase records require review before GSTR-3B preparation.",
      action: "Request GSTR-1 filing confirmation from Narmada Industrial Fasteners for BILL-4412.",
      rows: SME_GST_RECORDS.slice(0, 2).map((r) => ({ ref: r.ref, sub: r.gstr2bVal, val: r.booksVal, badge: r.state })),
    },
    bank: {
      title: "Unmatched Email / WhatsApp Statement Entries",
      context: "BNK-702 (₹1,85,000 credit) arrived via WhatsApp Business statement without customer reference.",
      action: "Assign customer remittance advice and confirm match in ledger.",
      rows: SME_BANK_RECON_ITEMS.slice(0, 2).map((b) => ({ ref: b.narration, sub: b.source, val: b.amount, badge: b.state })),
    },
    suppliers: {
      title: "Supplier Invoices Requiring Review",
      context: "BILL-4412 (₹3,45,000) is on hold due to missing GSTR-2B reflection.",
      action: "Resolve GST exception before releasing payment approval.",
      rows: SME_PAYABLES.slice(0, 2).map((p) => ({ ref: `${p.id} · ${p.supplier}`, sub: `Due ${p.dueDate} · ${p.gstState}`, val: p.amount, badge: p.approvalState })),
    },
  }[cat];

  return (
    <div className="sme-card" role="region" aria-label="SME Financial Exception Centre">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Financial Exception Centre · Illustrative</span>
          <h4 className="sme-card-title">{data.title}</h4>
        </div>
        <span className="sme-pill-badge sme-pill-badge--amber">Human Review</span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }} role="tablist" aria-label="Exception Categories">
        {[
          { id: "receivables", label: "Receivables" },
          { id: "gst", label: "GST" },
          { id: "bank", label: "Bank Reconciliation" },
          { id: "suppliers", label: "Supplier Transactions" },
        ].map((c) => {
          const active = cat === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCat(c.id as typeof cat)}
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
              {c.label}
            </button>
          );
        })}
      </div>

      <p style={{ margin: "0 0 12px", fontSize: "13.5px", color: "#374151" }}>{data.context}</p>

      <div className="sme-rows">
        {data.rows.map((r) => (
          <div key={r.ref} className="sme-row">
            <div>
              <div className="sme-row-title">{r.ref}</div>
              <div className="sme-row-sub">{r.sub}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "12.5px", fontWeight: 700 }}>{r.val}</span>
              <span className="sme-pill-badge sme-pill-badge--amber">{r.badge}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="sme-foot-note">
        <span>Suggested human review: {data.action}</span>
      </div>
    </div>
  );
}

export function SmeSolutionFinder({
  onInterestsChange,
}: {
  onInterestsChange?: (summary: string[]) => void;
}) {
  const [businessType, setBusinessType] = useState("Manufacturing");
  const [challenges, setChallenges] = useState<string[]>([
    "Overdue customer payments",
    "GST reconciliation",
  ]);
  const [system, setSystem] = useState("Tally");

  const toggleChallenge = (ch: string) => {
    const next = challenges.includes(ch)
      ? challenges.filter((x) => x !== ch)
      : [...challenges, ch];
    setChallenges(next);
    if (onInterestsChange) onInterestsChange(next);
  };

  const recommendations = [
    ...(challenges.includes("Overdue customer payments") || challenges.includes("Customer credit exposure")
      ? [{ name: "Customer-to-Cash & Credit Management", href: "/solutions/customer-to-cash/" }]
      : []),
    ...(challenges.includes("GST reconciliation") || challenges.includes("Bank reconciliation")
      ? [{ name: "GST & AI-Assisted Bank Reconciliation", href: "/solutions/gst-compliance/" }]
      : []),
    ...(challenges.includes("Inventory visibility") || businessType === "Manufacturing"
      ? [{ name: "Procure-to-Pay & Inventory Intelligence", href: "/solutions/procure-to-pay/" }]
      : []),
  ];

  const finalRecs =
    recommendations.length > 0
      ? recommendations
      : [{ name: "Unified Working Capital Overview", href: "/solutions/cash-and-banking/" }];

  return (
    <div className="sme-card" role="region" aria-label="Personalized SME Solution Finder">
      <div className="sme-card-head">
        <div>
          <span className="sme-kicker">Interactive Discovery · Local Only</span>
          <h4 className="sme-card-title">Personalized SME Solution Finder</h4>
        </div>
        <span className="sme-pill-badge">Rules-Based Guide</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: "13.5px", marginBottom: "6px" }}>
            1. What type of business do you operate?
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {["Manufacturing", "Wholesale & Distribution", "Trading", "B2B Services", "Other growing business"].map((bt) => (
              <button
                key={bt}
                type="button"
                aria-pressed={businessType === bt}
                onClick={() => setBusinessType(bt)}
                style={{
                  padding: "5px 11px",
                  borderRadius: "999px",
                  border: `1px solid ${businessType === bt ? "#185FA5" : "#DCE3EC"}`,
                  background: businessType === bt ? "#185FA5" : "#FAFAFC",
                  color: businessType === bt ? "#FFFFFF" : "#1F2937",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {bt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: "13.5px", marginBottom: "6px" }}>
            2. Which financial challenges matter most? (Select multiple)
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {[
              "Overdue customer payments",
              "Customer credit exposure",
              "Cash visibility",
              "GST reconciliation",
              "Bank reconciliation",
              "Inventory visibility",
            ].map((ch) => {
              const selected = challenges.includes(ch);
              return (
                <button
                  key={ch}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleChallenge(ch)}
                  style={{
                    padding: "5px 11px",
                    borderRadius: "999px",
                    border: `1px solid ${selected ? "#534AB7" : "#DCE3EC"}`,
                    background: selected ? "#F0EEFF" : "#FAFAFC",
                    color: selected ? "#534AB7" : "#1F2937",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {selected ? "✓ " : ""}{ch}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: "13.5px", marginBottom: "6px" }}>
            3. Which systems are part of your existing setup?
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {["Tally", "Zoho", "SAP", "Spreadsheets", "Other accounting or ERP systems"].map((sys) => (
              <button
                key={sys}
                type="button"
                aria-pressed={system === sys}
                onClick={() => setSystem(sys)}
                style={{
                  padding: "5px 11px",
                  borderRadius: "999px",
                  border: `1px solid ${system === sys ? "#185FA5" : "#DCE3EC"}`,
                  background: system === sys ? "#EAF3FC" : "#FAFAFC",
                  color: system === sys ? "#185FA5" : "#1F2937",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {sys}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "14px", borderRadius: "10px", background: "#F6F9FD", border: "1px solid #CFE2F7" }}>
          <div className="sme-kicker">Suggested Areas for {businessType} ({system})</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
            {finalRecs.map((rec) => (
              <a
                key={rec.name}
                href={rec.href}
                style={{
                  padding: "6px 12px",
                  borderRadius: "8px",
                  background: "#FFFFFF",
                  border: "1px solid #DCE3EC",
                  color: "#185FA5",
                  fontSize: "13px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {rec.name} →
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="sme-foot-note">
        <span>Illustrative starting-point guide — not a commercial quote or financial advice.</span>
      </div>
    </div>
  );
}
