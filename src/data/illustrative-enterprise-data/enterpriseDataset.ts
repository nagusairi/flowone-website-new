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
