import { useState } from "react";
import {
  ILLUSTRATIVE_BANK_RECONCILIATION,
  ILLUSTRATIVE_CASH_SUMMARY,
  ILLUSTRATIVE_COPILOT_SCENARIOS,
  ILLUSTRATIVE_GST_SUMMARY,
  ILLUSTRATIVE_INVENTORY_ITEMS,
  ILLUSTRATIVE_INVOICES,
  ILLUSTRATIVE_PAYABLES,
  ILLUSTRATIVE_STARTUP_META,
} from "../../data/illustrative-startup-data/startupDataset";
import "./startup-visuals.css";

interface VisualProps {
  compact?: boolean;
}

export function FinancialOverviewDashboard({ compact }: VisualProps) {
  return (
    <div className="sv-card" role="region" aria-label="Illustrative Financial Overview">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">Cash & Banking · Illustrative</span>
          <h4 className="sv-title">Unified Cash & Liquidity Position</h4>
        </div>
        <span className="sv-badge">Illustrative View</span>
      </div>

      <div className="sv-metrics-row">
        <div className="sv-metric">
          <div className="sv-metric-label">Expected Receipts</div>
          <div className="sv-metric-value sv-metric-value--blue">
            {ILLUSTRATIVE_CASH_SUMMARY.expectedReceiptsFormatted}
          </div>
        </div>
        <div className="sv-metric">
          <div className="sv-metric-label">Upcoming Payables</div>
          <div className="sv-metric-value">{ILLUSTRATIVE_CASH_SUMMARY.upcomingPayablesFormatted}</div>
        </div>
        <div className="sv-metric">
          <div className="sv-metric-label">Illustrative Net Cash</div>
          <div className="sv-metric-value sv-metric-value--violet">
            {ILLUSTRATIVE_CASH_SUMMARY.netCashPositionFormatted}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="sv-list">
          {ILLUSTRATIVE_CASH_SUMMARY.cashSeries.map((wk) => (
            <div key={wk.label} className="sv-row">
              <div className="sv-row-main">
                <span className="sv-row-ref">{wk.label} Cash Outlook</span>
                <span className="sv-row-sub">
                  Receipts ₹{(wk.receipts / 100000).toFixed(2)}L · Payables ₹{(wk.payables / 100000).toFixed(2)}L
                </span>
              </div>
              <span className="sv-badge sv-badge--neutral">
                Net ₹{(wk.net / 100000).toFixed(2)}L
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="sv-footer-note">
        <span>{ILLUSTRATIVE_STARTUP_META.disclaimer}</span>
        <span>Updated via statement intake & ledgers</span>
      </div>
    </div>
  );
}

export function ReceivablesCollectionsDashboard() {
  const [selectedId, setSelectedId] = useState(ILLUSTRATIVE_INVOICES[0].id);
  const active = ILLUSTRATIVE_INVOICES.find((inv) => inv.id === selectedId) || ILLUSTRATIVE_INVOICES[0];

  return (
    <div className="sv-card" role="region" aria-label="Illustrative Receivables and Collections">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">Customer-to-Cash · Illustrative</span>
          <h4 className="sv-title">Receivables & Collection Queue</h4>
        </div>
        <span className="sv-badge">3 Open Invoices</span>
      </div>

      <div className="sv-list">
        {ILLUSTRATIVE_INVOICES.map((inv) => (
          <button
            key={inv.id}
            type="button"
            onClick={() => setSelectedId(inv.id)}
            className="sv-row"
            style={{
              textAlign: "left",
              width: "100%",
              cursor: "pointer",
              borderColor: inv.id === active.id ? "#185FA5" : undefined,
              background: inv.id === active.id ? "#F4F9FE" : undefined,
            }}
          >
            <div className="sv-row-main">
              <span className="sv-row-ref">
                {inv.id} · {inv.customer}
              </span>
              <span className="sv-row-sub">
                {inv.dueDate} · {inv.channel}
              </span>
            </div>
            <div className="sv-row-right">
              <span className="sv-amount">{inv.amountFormatted}</span>
              <span
                className={`sv-badge ${
                  inv.status === "Past Due"
                    ? "sv-badge--amber"
                    : inv.status === "Review Needed"
                    ? "sv-badge--violet"
                    : ""
                }`}
              >
                {inv.status}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="sv-footer-note">
        <span>Selected: {active.orderId} → {active.note}</span>
        <span>Human-reviewed follow-up</span>
      </div>
    </div>
  );
}

export function CreditManagementDashboard() {
  return (
    <div className="sv-card" role="region" aria-label="Illustrative Credit Management">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">Credit Controls · Illustrative</span>
          <h4 className="sv-title">Customer Exposure & Limit Review</h4>
        </div>
        <span className="sv-badge sv-badge--violet">Policy Check</span>
      </div>
      <div className="sv-list">
        <div className="sv-row">
          <div className="sv-row-main">
            <span className="sv-row-ref">Apex Precision Assemblies</span>
            <span className="sv-row-sub">Exposure ₹5,90,000 / Limit ₹7,50,000 · 1 overdue invoice</span>
          </div>
          <span className="sv-badge sv-badge--amber">Review Before Dispatch</span>
        </div>
        <div className="sv-row">
          <div className="sv-row-main">
            <span className="sv-row-ref">Northstar Logistics</span>
            <span className="sv-row-sub">Exposure ₹3,50,000 / Limit ₹10,00,000 · Within terms</span>
          </div>
          <span className="sv-badge">Healthy</span>
        </div>
      </div>
      <div className="sv-footer-note">
        <span>Illustrative credit guardrails · Final release approved by finance lead</span>
      </div>
    </div>
  );
}

export function BankReconciliationDashboard() {
  return (
    <div className="sv-card" role="region" aria-label="Illustrative Bank Statement Reconciliation">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">Bank Reconciliation · Email & WhatsApp Intake</span>
          <h4 className="sv-title">Statement Intake & AI-Assisted Matching</h4>
        </div>
        <span className="sv-badge">No Direct Bank Feed Required</span>
      </div>

      <div className="sv-list">
        {ILLUSTRATIVE_BANK_RECONCILIATION.map((entry) => (
          <div key={entry.id} className="sv-row">
            <div className="sv-row-main">
              <span className="sv-row-ref">
                {entry.date} · {entry.narration}
              </span>
              <span className="sv-row-sub">
                Source: {entry.source} → {entry.matchedRef}
              </span>
            </div>
            <div className="sv-row-right">
              <span className="sv-amount">{entry.amount}</span>
              <span
                className={`sv-badge ${
                  entry.reconciliationState === "Needs Review" ? "sv-badge--amber" : ""
                }`}
              >
                {entry.reconciliationState}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="sv-footer-note">
        <span>Statements received via Email PDF or WhatsApp Business</span>
        <span>Matched entries await ledger confirmation</span>
      </div>
    </div>
  );
}

export function GstReconciliationDashboard() {
  return (
    <div className="sv-card" role="region" aria-label="Illustrative GST Reconciliation">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">GST & Compliance · Books vs GSTR-2B</span>
          <h4 className="sv-title">Input Tax Credit Exception Review</h4>
        </div>
        <span className="sv-badge sv-badge--amber">1 Exception Flagged</span>
      </div>

      <div className="sv-metrics-row">
        <div className="sv-metric">
          <div className="sv-metric-label">Purchase Records</div>
          <div className="sv-metric-value">{ILLUSTRATIVE_GST_SUMMARY.totalPurchaseRecords}</div>
        </div>
        <div className="sv-metric">
          <div className="sv-metric-label">Matched in GSTR-2B</div>
          <div className="sv-metric-value sv-metric-value--blue">
            {ILLUSTRATIVE_GST_SUMMARY.matchedInGstr2B}
          </div>
        </div>
        <div className="sv-metric">
          <div className="sv-metric-label">ITC Under Review</div>
          <div className="sv-metric-value sv-metric-value--amber">₹8,730</div>
        </div>
      </div>

      <div className="sv-row" style={{ borderColor: "#FED7AA", background: "#FFFBF5" }}>
        <div className="sv-row-main">
          <span className="sv-row-ref">{ILLUSTRATIVE_GST_SUMMARY.exceptionRef}</span>
          <span className="sv-row-sub">
            {ILLUSTRATIVE_GST_SUMMARY.exceptionSupplier} · Recorded in books, missing in GSTR-2B
          </span>
        </div>
        <div className="sv-row-right">
          <span className="sv-amount">{ILLUSTRATIVE_GST_SUMMARY.exceptionAmount}</span>
          <span className="sv-badge sv-badge--amber">Follow Up Supplier</span>
        </div>
      </div>

      <div className="sv-footer-note">
        <span>{ILLUSTRATIVE_GST_SUMMARY.statusLabel}</span>
      </div>
    </div>
  );
}

export function ProcurementPayablesDashboard() {
  return (
    <div className="sv-card" role="region" aria-label="Illustrative Procurement and Accounts Payable">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">Procure-to-Pay · Illustrative</span>
          <h4 className="sv-title">Supplier Bills & Approval Queue</h4>
        </div>
        <span className="sv-badge">₹6,85,000 Total</span>
      </div>

      <div className="sv-list">
        {ILLUSTRATIVE_PAYABLES.map((bill) => (
          <div key={bill.id} className="sv-row">
            <div className="sv-row-main">
              <span className="sv-row-ref">
                {bill.id} ({bill.poId}) · {bill.supplier}
              </span>
              <span className="sv-row-sub">
                Due {bill.dueDate} · {bill.gstStatus}
              </span>
            </div>
            <div className="sv-row-right">
              <span className="sv-amount">{bill.amountFormatted}</span>
              <span
                className={`sv-badge ${
                  bill.approvalState === "Human Sign-off Pending" ? "sv-badge--amber" : "sv-badge--neutral"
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

export function DocumentIntelligenceDashboard() {
  const [verified, setVerified] = useState(false);

  return (
    <div className="sv-card" role="region" aria-label="Illustrative Document Intelligence">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">Document Intelligence · Illustrative</span>
          <h4 className="sv-title">Structured Extraction → Human Review</h4>
        </div>
        <span className={`sv-badge ${verified ? "" : "sv-badge--violet"}`}>
          {verified ? "Reviewed by Finance" : "Awaiting Review"}
        </span>
      </div>

      <div className="sv-list">
        <div className="sv-row">
          <div className="sv-row-main">
            <span className="sv-row-ref">Source: Deccan_Polymer_Bill_882.pdf</span>
            <span className="sv-row-sub">Extracted PO: PO-319 · Amount: ₹48,500 · GSTIN Verified</span>
          </div>
          <button type="button" className="sv-action-btn" onClick={() => setVerified((v) => !v)}>
            {verified ? "Reset State" : "Mark Reviewed"}
          </button>
        </div>
      </div>

      <div className="sv-footer-note">
        <span>AI extracts line items & tax fields; your team confirms posting.</span>
      </div>
    </div>
  );
}

export function InventoryIntelligenceDashboard() {
  return (
    <div className="sv-card" role="region" aria-label="Illustrative Inventory Intelligence">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">Business Operations · Where Relevant</span>
          <h4 className="sv-title">Stock Visibility & Reorder Signals</h4>
        </div>
        <span className="sv-badge sv-badge--amber">1 Low Stock Item</span>
      </div>
      <div className="sv-list">
        {ILLUSTRATIVE_INVENTORY_ITEMS.map((item) => (
          <div key={item.sku} className="sv-row">
            <div className="sv-row-main">
              <span className="sv-row-ref">
                {item.sku} · {item.name}
              </span>
              <span className="sv-row-sub">
                {item.warehouse} · On hand: {item.onHand} (Reorder at {item.reorderPoint})
              </span>
            </div>
            <span className={`sv-badge ${item.status === "Low Stock" ? "sv-badge--amber" : ""}`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FinanceCopilotDashboard() {
  const [activeId, setActiveId] = useState(ILLUSTRATIVE_COPILOT_SCENARIOS[0].id);
  const scenario =
    ILLUSTRATIVE_COPILOT_SCENARIOS.find((s) => s.id === activeId) || ILLUSTRATIVE_COPILOT_SCENARIOS[0];

  return (
    <div className="sv-card" role="region" aria-label="Simulated flowOne Finance Copilot">
      <div className="sv-header">
        <div className="sv-title-group">
          <span className="sv-kicker">flowOne Finance Copilot · Simulated Experience</span>
          <h4 className="sv-title">Decision Support with Human Sign-Off</h4>
        </div>
        <span className="sv-badge sv-badge--violet">Interactive Simulation</span>
      </div>

      <div className="sv-tabs" role="tablist" aria-label="Copilot Questions">
        {ILLUSTRATIVE_COPILOT_SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === activeId}
            className={`sv-tab ${item.id === activeId ? "sv-tab--active" : ""}`}
            onClick={() => setActiveId(item.id)}
          >
            {item.question}
          </button>
        ))}
      </div>

      <div className="sv-metrics-row">
        {scenario.metrics.map((m) => (
          <div key={m.label} className="sv-metric">
            <div className="sv-metric-label">{m.label}</div>
            <div className={`sv-metric-value ${m.tone ? `sv-metric-value--${m.tone}` : ""}`}>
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
          marginBottom: "12px",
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
          AI-Assisted Interpretation · {scenario.tag}
        </div>
        <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.55, color: "#1F2937" }}>
          {scenario.aiAnalysis}
        </p>
      </div>

      <div className="sv-list">
        {scenario.rows.map((r) => (
          <div key={r.ref} className="sv-row">
            <div className="sv-row-main">
              <span className="sv-row-ref">{r.ref}</span>
              <span className="sv-row-sub">{r.detail}</span>
            </div>
            <div className="sv-row-right">
              <span className="sv-amount">{r.amount}</span>
              <span className="sv-badge sv-badge--neutral">{r.state}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="sv-footer-note">
        <span>Suggested review action: {scenario.suggestedAction}</span>
        <span>{scenario.humanApprovalNote}</span>
      </div>
    </div>
  );
}
