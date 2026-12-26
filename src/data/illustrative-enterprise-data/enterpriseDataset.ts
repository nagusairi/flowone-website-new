/**
 * Centralized Illustrative Enterprise Dataset for flowOne for Enterprises
 * All figures, entities, and transactions are illustrative examples only.
 */

export const ENT_META = {
  entityName: "Vardhman Industrial Holdings Ltd. (Illustrative Multi-Entity)",
  disclaimer: "Illustrative executive simulation — not actual customer metrics.",
  currency: "INR",
};

export interface ExecutiveBriefTopic {
  id: string;
  label: string;
  summary: string;
  metrics: Array<{ label: string; value: string; note: string }>;
  exceptions: Array<{ ref: string; entity: string; detail: string; state: string }>;
  reviewQuestions: string[];
  capabilities: Array<{ name: string; href: string }>;
}

export const EXECUTIVE_BRIEF_TOPICS: ExecutiveBriefTopic[] = [
  {
    id: "receivables",
    label: "Receivables",
    summary:
      "Consolidated open receivables across three operating units stand at ₹18.40 Cr, with ₹3.15 Cr past due beyond 30 days concentrated in four distributor accounts.",
    metrics: [
      { label: "Open Receivables", value: "₹18.40 Cr", note: "Across 3 entities" },
      { label: "Past Due (30+ Days)", value: "₹3.15 Cr", note: "4 priority accounts" },
      { label: "Disputed Invoices", value: "₹0.84 Cr", note: "Awaiting credit note review" },
    ],
    exceptions: [
      { ref: "ENT-INV-9041", entity: "West Zone Distribution", detail: "₹1.42 Cr · 38 days past due · Credit limit review flagged", state: "Escalated" },
      { ref: "ENT-INV-8994", entity: "Deccan Infrastructure", detail: "₹0.84 Cr · Quantity variance raised by buyer", state: "Under Review" },
    ],
    reviewQuestions: [
      "Should credit holds apply to West Zone Distribution pending settlement of ENT-INV-9041?",
      "Are regional collection teams aligned with sales leads on disputed quantity variances?",
    ],
    capabilities: [
      { name: "Customer-to-Cash", href: "/solutions/customer-to-cash/" },
      { name: "Credit Management", href: "/solutions/credit-management/" },
    ],
  },
  {
    id: "working-capital",
    label: "Working Capital",
    summary:
      "Recorded cash across operating accounts totals ₹9.60 Cr against ₹11.20 Cr in 14-day supplier commitments, making collection cadence on overdue B2B invoices the primary liquidity lever.",
    metrics: [
      { label: "Recorded Cash", value: "₹9.60 Cr", note: "Statement-reconciled" },
      { label: "14-Day Payables", value: "₹11.20 Cr", note: "Scheduled vendor batches" },
      { label: "Inventory Capital", value: "₹24.10 Cr", note: "4 plants & 6 depots" },
    ],
    exceptions: [
      { ref: "WC-HOLD-12", entity: "Pune Plant II", detail: "₹2.10 Cr slow-moving alloy stock > 75 days on hand", state: "Review" },
      { ref: "WC-AR-08", entity: "National OEM Accounts", detail: "₹3.15 Cr overdue collections impacting 14-day buffer", state: "Priority" },
    ],
    reviewQuestions: [
      "Which non-urgent raw material replenishments can be deferred until Plant II stock clears?",
      "Which top-five overdue customer receipts should be prioritised this week?",
    ],
    capabilities: [
      { name: "Cash & Banking", href: "/solutions/cash-and-banking/" },
      { name: "Inventory Intelligence", href: "/solutions/inventory-intelligence/" },
    ],
  },
  {
    id: "payables",
    label: "Payables",
    summary:
      "412 supplier invoices totalling ₹11.20 Cr are queued for upcoming settlement; 9 invoices totalling ₹0.92 Cr carry GST or three-way PO matching exceptions.",
    metrics: [
      { label: "Queued Payables", value: "₹11.20 Cr", note: "412 supplier bills" },
      { label: "PO Match Exceptions", value: "6 Bills", note: "GRN quantity variance" },
      { label: "GST Hold Value", value: "₹0.92 Cr", note: "Missing in GSTR-2B" },
    ],
    exceptions: [
      { ref: "AP-7741", entity: "Kalinga Precision Castings", detail: "₹0.54 Cr · Invoice rate differs from PO-4410", state: "Approval Hold" },
      { ref: "AP-7738", entity: "Eastern Freight Lines", detail: "₹0.38 Cr · Not yet reflected in GSTR-2B", state: "GST Hold" },
    ],
    reviewQuestions: [
      "Have plant procurement leads validated the rate amendment on PO-4410?",
      "Which vendor GST holds should remain paused until GSTR-1 updates are confirmed?",
    ],
    capabilities: [
      { name: "Procure-to-Pay", href: "/solutions/procure-to-pay/" },
      { name: "Accounts Payable", href: "/solutions/accounts-payable/" },
    ],
  },
  {
    id: "financial-close",
    label: "Financial Close",
    summary:
      "Month-end close readiness across 3 subsidiaries shows 94% ledger items reviewed, with 14 bank statement entries and 4 inter-unit reconciliations awaiting controller sign-off.",
    metrics: [
      { label: "Close Items Reviewed", value: "94%", note: "Across 3 entities" },
      { label: "Unreconciled Bank Lines", value: "14 Lines", note: "Email/WhatsApp intake" },
      { label: "Pending Sign-Offs", value: "4 Schedules", note: "Controller queue" },
    ],
    exceptions: [
      { ref: "CLS-BNK-19", entity: "Unit II Operating A/C", detail: "₹0.46 Cr credit UTR without remittance mapping", state: "Awaiting Remittance" },
      { ref: "CLS-IC-03", entity: "Inter-Unit Stock Transfer", detail: "₹0.28 Cr in-transit timing difference", state: "Controller Review" },
    ],
    reviewQuestions: [
      "Which subsidiary controllers need support clearing the 14 unmapped bank statement lines?",
      "Are all inter-unit stock transfer cut-off entries documented prior to close?",
    ],
    capabilities: [
      { name: "Financial Close", href: "/solutions/financial-close/" },
      { name: "Accounting Hub", href: "/platform/accounting-hub/" },
    ],
  },
  {
    id: "compliance",
    label: "Compliance Exceptions",
    summary:
      "Purchase register comparison against GSTR-2B across 1,280 monthly invoices shows 1,264 exact matches and 16 exceptions requiring vendor follow-up or ITC deferral.",
    metrics: [
      { label: "Monthly Purchase Bills", value: "1,280", note: "Consolidated GSTINs" },
      { label: "Matched in GSTR-2B", value: "1,264", note: "Verified match" },
      { label: "ITC Under Review", value: "₹16.40 L", note: "16 flagged invoices" },
    ],
    exceptions: [
      { ref: "GST-EX-091", entity: "Multiple Suppliers (11)", detail: "Invoices recorded in books, absent in GSTR-2B", state: "Vendor Follow-up" },
      { ref: "GST-EX-088", entity: "Tax Rate Variance (5)", detail: "CGST/SGST vs IGST classification mismatch", state: "Tax Review" },
    ],
    reviewQuestions: [
      "Which high-value vendors have repeated GSTR-1 filing delays across consecutive months?",
      "Should ₹16.40 L of unmatched ITC be deferred in this cycle pending vendor rectification?",
    ],
    capabilities: [
      { name: "GST & Compliance", href: "/solutions/gst-compliance/" },
      { name: "Document Intelligence", href: "/platform/document-intelligence/" },
    ],
  },
];

export const GOVERNANCE_TRANSACTIONS = [
  {
    id: "tx-po",
    transaction: "Capital & Raw Material Purchase (PO-4410)",
    document: "Vendor Quote + Purchase Order + GRN",
    workflow: "Multi-level threshold routing (Plant → Procurement → Finance)",
    approval: "Dual sign-off required above threshold",
    decision: "Recorded with timestamped approver context before AP posting",
  },
  {
    id: "tx-credit",
    transaction: "Enterprise Credit Release (ENT-INV-9041)",
    document: "Customer Exposure Sheet + Ageing Ledger",
    workflow: "Credit policy check against overdue balance",
    approval: "Credit Committee / Finance Controller override review",
    decision: "Dispatch release or hold logged with rationale",
  },
  {
    id: "tx-recon",
    transaction: "Bank Statement Matching (CLS-BNK-19)",
    document: "Email / WhatsApp PDF Bank Statement + Remittance Advice",
    workflow: "AI-assisted matching → Exception queue",
    approval: "Controller verification of unmatched UTR entries",
    decision: "Confirmed reconciliation entry in close schedule",
  },
];

export const ENTERPRISE_INTEGRATIONS = [
  { name: "SAP", category: "Enterprise ERP", scope: "Coordinates alongside supported SAP setups for upstream approvals, document intelligence, and exception workflows." },
  { name: "Tally", category: "Accounting & Ledgers", scope: "Works alongside Tally across subsidiaries and branches; specific sync scope is confirmed during assessment." },
  { name: "Zoho", category: "Business & Finance", scope: "Connects supported Zoho Books and operational workflows into unified review queues." },
  { name: "PayG", category: "Payment Coordination", scope: "Pairs collection reminders with PayG payment links tied to open customer receivables." },
  { name: "Email", category: "Statement & Document Intake", scope: "Ingests bank statements, vendor invoices, and remittance advice into structured review queues." },
  { name: "WhatsApp Business", category: "Communication & Intake", scope: "Supports structured customer/vendor follow-ups and statement intake alongside Email." },
];

export interface DecisionScenario {
  id: string;
  code: string;
  label: string;
  signal: string;
  context: string;
  implication: string;
  managementReview: string[];
  chartTitle: string;
  chartPeriod: string;
  chartAssumption: string;
  bars: Array<{ label: string; value: number; formatted: string; highlight?: boolean }>;
  affectedDomains: string[];
  copilotQuestion: string;
  copilotAnswer: string;
  capabilities: Array<{ name: string; href: string }>;
}

export const DECISION_THEATRE_SCENARIOS: DecisionScenario[] = [
  {
    id: "delayed-payments",
    code: "Scenario A",
    label: "Delayed customer payments",
    signal: "ENT-INV-9041 (₹1.42 Cr) for West Zone Distribution is 38 days past due.",
    context: "Total open receivables stand at ₹18.40 Cr across 3 entities, with ₹3.15 Cr past due beyond 30 days.",
    implication: "Delayed collection reduces the near-term cash buffer ahead of ₹11.20 Cr in 14-day supplier commitments.",
    managementReview: [
      "Should credit holds apply to West Zone Distribution pending settlement?",
      "Are regional collectors aligned with sales leads on disputed balances?",
    ],
    chartTitle: "Receivables Ageing Composition (₹ Cr)",
    chartPeriod: "Illustrative Monthly Snapshot · INR Crores",
    chartAssumption: "Assumes stable invoicing cadence across 3 operating units.",
    bars: [
      { label: "Current", value: 11.4, formatted: "₹11.40 Cr" },
      { label: "1–30 Days", value: 3.85, formatted: "₹3.85 Cr" },
      { label: "31–60 Days", value: 2.15, formatted: "₹2.15 Cr", highlight: true },
      { label: "60+ Days", value: 1.0, formatted: "₹1.00 Cr", highlight: true },
    ],
    affectedDomains: ["Customer-to-Cash", "Customer credit", "Cash and banking", "Payables", "Management review"],
    copilotQuestion: "Which outstanding invoices need review?",
    copilotAnswer:
      "ENT-INV-9041 (₹1.42 Cr, 38 days overdue) and ENT-INV-8994 (₹0.84 Cr, quantity variance) account for 72% of priority receivables requiring controller and sales alignment.",
    capabilities: [
      { name: "Customer-to-Cash", href: "/solutions/customer-to-cash/" },
      { name: "Credit Management", href: "/solutions/credit-management/" },
    ],
  },
  {
    id: "inventory-pressure",
    code: "Scenario B",
    label: "Inventory pressure",
    signal: "₹2.10 Cr of alloy stock at Pune Plant II has exceeded 75 days on hand.",
    context: "Total inventory capital across 4 plants and 6 depots stands at ₹24.10 Cr.",
    implication: "Excess slow-moving stock ties up working capital while Ahmedabad Depot needs replenishment on fast-moving SKUs.",
    managementReview: [
      "Which raw material replenishments can be deferred until Plant II stock clears?",
      "Can inter-depot transfers balance Ahmedabad stock without new POs?",
    ],
    chartTitle: "Inventory Capital by Age Bucket (₹ Cr)",
    chartPeriod: "Illustrative Plant & Depot Snapshot · INR Crores",
    chartAssumption: "Valuation based on illustrative standard cost across 4 plants.",
    bars: [
      { label: "0–30 Days", value: 14.2, formatted: "₹14.20 Cr" },
      { label: "31–60 Days", value: 5.8, formatted: "₹5.80 Cr" },
      { label: "61–75 Days", value: 2.0, formatted: "₹2.00 Cr" },
      { label: "75+ Days", value: 2.1, formatted: "₹2.10 Cr", highlight: true },
    ],
    affectedDomains: ["Inventory", "Procurement", "Payables", "Cash and banking", "Management review"],
    copilotQuestion: "Which inventory records deserve attention?",
    copilotAnswer:
      "Pune Plant II holds ₹2.10 Cr in alloy inventory past 75 days on hand; deferring duplicate POs preserves short-term liquidity.",
    capabilities: [
      { name: "Inventory Intelligence", href: "/solutions/inventory-intelligence/" },
      { name: "Procure-to-Pay", href: "/solutions/procure-to-pay/" },
    ],
  },
  {
    id: "gst-exceptions",
    code: "Scenario C",
    label: "GST reconciliation exceptions",
    signal: "16 of 1,280 monthly purchase invoices show Books vs. GSTR-2B variances (₹16.40 L ITC).",
    context: "1,264 invoices match GSTR-2B exactly; 11 bills are missing in GSTR-2B and 5 have tax rate mismatches.",
    implication: "Unresolved variances risk temporary ITC deferral or supplier settlement holds.",
    managementReview: [
      "Which vendors have repeated GSTR-1 filing delays across consecutive cycles?",
      "Should ₹16.40 L of unmatched ITC be deferred pending supplier rectification?",
    ],
    chartTitle: "Monthly Purchase Register vs. GSTR-2B (Bills)",
    chartPeriod: "Illustrative Monthly Filing Cycle · Bill Count",
    chartAssumption: "Reflects consolidated GSTINs prior to GSTR-3B preparation.",
    bars: [
      { label: "Matched", value: 1264, formatted: "1,264 Bills" },
      { label: "Missing in 2B", value: 11, formatted: "11 Bills", highlight: true },
      { label: "Rate Mismatch", value: 5, formatted: "5 Bills", highlight: true },
    ],
    affectedDomains: ["GST and compliance", "Procurement", "Payables", "Accounting", "Management review"],
    copilotQuestion: "Which GST records require reconciliation?",
    copilotAnswer:
      "11 invoices (including AP-7738 for ₹0.38 Cr) are absent from GSTR-2B and 5 have CGST/IGST classification mismatches requiring vendor follow-up.",
    capabilities: [
      { name: "GST & Compliance", href: "/solutions/gst-compliance/" },
      { name: "Document Intelligence", href: "/platform/document-intelligence/" },
    ],
  },
  {
    id: "close-exceptions",
    code: "Scenario D",
    label: "Financial close exceptions",
    signal: "14 Email/WhatsApp bank statement lines and 4 inter-unit schedules remain open.",
    context: "94% of month-end close items across 3 subsidiaries have been reviewed by controllers.",
    implication: "Unmapped UTR credits (such as CLS-BNK-19 for ₹0.46 Cr) delay final close sign-off.",
    managementReview: [
      "Which subsidiary controllers need remittance advice to clear the 14 bank lines?",
      "Are inter-unit stock transfer cut-offs documented before close?",
    ],
    chartTitle: "Month-End Close Readiness (%)",
    chartPeriod: "Illustrative Close Cycle · 3 Subsidiaries",
    chartAssumption: "Tracks review completion across scheduled close tasks.",
    bars: [
      { label: "AR Cut-off", value: 100, formatted: "100%" },
      { label: "AP Review", value: 96, formatted: "96%" },
      { label: "Bank Recon", value: 86, formatted: "86%", highlight: true },
      { label: "Inter-Unit", value: 92, formatted: "92%", highlight: true },
    ],
    affectedDomains: ["Accounting", "Cash and banking", "GST and compliance", "Management review"],
    copilotQuestion: "What unresolved information needs review before financial close?",
    copilotAnswer:
      "14 bank statement entries received via Email/WhatsApp (including CLS-BNK-19 ₹0.46 Cr) and 4 inter-unit cut-off schedules await controller verification.",
    capabilities: [
      { name: "Financial Close", href: "/solutions/financial-close/" },
      { name: "Accounting Hub", href: "/platform/accounting-hub/" },
    ],
  },
  {
    id: "supplier-commitments",
    code: "Scenario E",
    label: "Supplier commitments",
    signal: "₹11.20 Cr across 412 supplier invoices is scheduled over the next 14 days.",
    context: "9 supplier invoices (₹0.92 Cr) carry PO rate variances or GSTR-2B holds.",
    implication: "Releasing AP-7741 (₹0.54 Cr) without resolving PO-4410 rate variance risks overpayment.",
    managementReview: [
      "Have plant procurement leads signed off on the rate amendment for PO-4410?",
      "Which GST-held vendor invoices should remain paused until GSTR-1 updates?",
    ],
    chartTitle: "14-Day Payable Queue Breakdown (₹ Cr)",
    chartPeriod: "Illustrative 14-Day Horizon · INR Crores",
    chartAssumption: "Excludes unbilled POs awaiting goods receipt.",
    bars: [
      { label: "Cleared for Review", value: 10.28, formatted: "₹10.28 Cr" },
      { label: "PO Variance Hold", value: 0.54, formatted: "₹0.54 Cr", highlight: true },
      { label: "GST Hold", value: 0.38, formatted: "₹0.38 Cr", highlight: true },
    ],
    affectedDomains: ["Procurement", "Payables", "GST and compliance", "Cash and banking", "Management review"],
    copilotQuestion: "Which financial commitments are affected by exceptions?",
    copilotAnswer:
      "₹10.28 Cr is cleared for scheduled review, while AP-7741 (₹0.54 Cr PO variance) and AP-7738 (₹0.38 Cr GST hold) require procurement and tax sign-off.",
    capabilities: [
      { name: "Procure-to-Pay", href: "/solutions/procure-to-pay/" },
      { name: "Accounts Payable", href: "/solutions/accounts-payable/" },
    ],
  },
];
