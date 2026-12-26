/**
 * Centralized Illustrative Startup Dataset for flowOne for Startups
 * All figures, entities, and transactions are illustrative examples only.
 * Consistent across Variation F and the Startups Visual Asset Lab.
 */

export interface IllustrativeInvoice {
  id: string;
  orderId: string;
  customer: string;
  amount: number;
  amountFormatted: string;
  dueDate: string;
  status: "Past Due" | "Review Needed" | "Scheduled" | "Received";
  daysPastDue?: number;
  channel: "Email" | "WhatsApp Business";
  note: string;
}

export interface IllustrativePayable {
  id: string;
  poId: string;
  supplier: string;
  amount: number;
  amountFormatted: string;
  dueDate: string;
  gstStatus: "Matched in GSTR-2B" | "Missing in GSTR-2B" | "Pending Review";
  approvalState: "Human Sign-off Pending" | "Reviewed" | "Scheduled";
}

export interface IllustrativeBankEntry {
  id: string;
  date: string;
  source: "Email Statement (PDF)" | "WhatsApp Business Statement";
  narration: string;
  amount: string;
  type: "Credit" | "Debit";
  reconciliationState: "AI-Matched" | "Needs Review";
  matchedRef?: string;
}

export interface IllustrativeInventoryItem {
  sku: string;
  name: string;
  warehouse: string;
  onHand: number;
  reorderPoint: number;
  status: "Healthy" | "Low Stock";
}

export interface IllustrativeCopilotScenario {
  id: string;
  question: string;
  tag: string;
  summary: string;
  aiAnalysis: string;
  suggestedAction: string;
  humanApprovalNote: string;
  metrics: Array<{ label: string; value: string; tone?: "blue" | "violet" | "amber" | "neutral" }>;
  rows: Array<{ ref: string; detail: string; amount: string; state: string }>;
}

export const ILLUSTRATIVE_STARTUP_META = {
  companyName: "Kinetix Components Pvt. Ltd. (Illustrative)",
  period: "Illustrative Monthly Snapshot",
  disclaimer: "Illustrative example data — not actual customer metrics.",
  currency: "INR",
};

export const ILLUSTRATIVE_CASH_SUMMARY = {
  expectedReceipts: 1420000,
  expectedReceiptsFormatted: "₹14,20,000",
  upcomingPayables: 685000,
  upcomingPayablesFormatted: "₹6,85,000",
  netCashPosition: 735000,
  netCashPositionFormatted: "₹7,35,000",
  cashSeries: [
    { label: "Wk 1", receipts: 310000, payables: 145000, net: 510000 },
    { label: "Wk 2", receipts: 360000, payables: 170000, net: 585000 },
    { label: "Wk 3", receipts: 340000, payables: 190000, net: 640000 },
    { label: "Wk 4", receipts: 410000, payables: 180000, net: 735000 },
  ],
};

export const ILLUSTRATIVE_INVOICES: IllustrativeInvoice[] = [
  {
    id: "INV-10482",
    orderId: "SO-10482",
    customer: "Apex Precision Assemblies",
    amount: 590000,
    amountFormatted: "₹5,90,000",
    dueDate: "14 Oct (4 days past due)",
    status: "Past Due",
    daysPastDue: 4,
    channel: "WhatsApp Business",
    note: "Follow-up thread linked to customer ledger",
  },
  {
    id: "INV-10479",
    orderId: "SO-10479",
    customer: "Verma Industrial Supply",
    amount: 480000,
    amountFormatted: "₹4,80,000",
    dueDate: "22 Oct (Due in 4 days)",
    status: "Review Needed",
    channel: "Email",
    note: "PO-7712 dispatch confirmation attached",
  },
  {
    id: "INV-10475",
    orderId: "SO-10475",
    customer: "Northstar Logistics",
    amount: 350000,
    amountFormatted: "₹3,50,000",
    dueDate: "28 Oct (Scheduled)",
    status: "Scheduled",
    channel: "Email",
    note: "Credit limit review completed",
  },
];

export const ILLUSTRATIVE_PAYABLES: IllustrativePayable[] = [
  {
    id: "Bill #882",
    poId: "PO-319",
    supplier: "Deccan Polymer Works",
    amount: 48500,
    amountFormatted: "₹48,500",
    dueDate: "21 Oct",
    gstStatus: "Missing in GSTR-2B",
    approvalState: "Human Sign-off Pending",
  },
  {
    id: "Bill #879",
    poId: "PO-315",
    supplier: "Metro Freight & Carriers",
    amount: 214000,
    amountFormatted: "₹2,14,000",
    dueDate: "24 Oct",
    gstStatus: "Matched in GSTR-2B",
    approvalState: "Reviewed",
  },
  {
    id: "Bill #874",
    poId: "PO-310",
    supplier: "Shakti Metal Forgings",
    amount: 422500,
    amountFormatted: "₹4,22,500",
    dueDate: "29 Oct",
    gstStatus: "Matched in GSTR-2B",
    approvalState: "Scheduled",
  },
];

export const ILLUSTRATIVE_GST_SUMMARY = {
  totalPurchaseRecords: 43,
  matchedInGstr2B: 42,
  exceptionsCount: 1,
  exceptionRef: "Supplier Bill #882 (PO-319)",
  exceptionSupplier: "Deccan Polymer Works",
  exceptionAmount: "₹48,500",
  itcAtRisk: "₹8,730 (18% GST)",
  statusLabel: "42 of 43 purchase records matched · 1 exception flagged for review",
};

export const ILLUSTRATIVE_BANK_RECONCILIATION: IllustrativeBankEntry[] = [
  {
    id: "STMT-901",
    date: "18 Oct",
    source: "Email Statement (PDF)",
    narration: "NEFT/APEX-PRECISION/10482",
    amount: "₹5,90,000",
    type: "Credit",
    reconciliationState: "AI-Matched",
    matchedRef: "INV-10482",
  },
  {
    id: "STMT-902",
    date: "18 Oct",
    source: "WhatsApp Business Statement",
    narration: "IMPS/DECCAN-POLY/882",
    amount: "₹48,500",
    type: "Debit",
    reconciliationState: "Needs Review",
    matchedRef: "Bill #882 (GSTR-2B exception)",
  },
  {
    id: "STMT-903",
    date: "17 Oct",
    source: "Email Statement (PDF)",
    narration: "RTGS/METRO-FREIGHT/879",
    amount: "₹2,14,000",
    type: "Debit",
    reconciliationState: "AI-Matched",
    matchedRef: "Bill #879",
  },
];

export const ILLUSTRATIVE_INVENTORY_ITEMS: IllustrativeInventoryItem[] = [
  {
    sku: "SKU-AL-402",
    name: "Anodized Valve Housing",
    warehouse: "Pune Hub A",
    onHand: 42,
    reorderPoint: 60,
    status: "Low Stock",
  },
  {
    sku: "SKU-CU-118",
    name: "Copper Busbar Assembly",
    warehouse: "Pune Hub A",
    onHand: 210,
    reorderPoint: 100,
    status: "Healthy",
  },
  {
    sku: "SKU-PK-094",
    name: "Export Crating Kit",
    warehouse: "Bengaluru Hub B",
    onHand: 88,
    reorderPoint: 50,
    status: "Healthy",
  },
];

export const ILLUSTRATIVE_COPILOT_SCENARIOS: IllustrativeCopilotScenario[] = [
  {
    id: "invoices-attention",
    question: "Which outstanding invoices need attention?",
    tag: "Receivables Review",
    summary: "1 invoice is past due and 1 invoice is approaching its due date within 4 days.",
    aiAnalysis:
      "INV-10482 (₹5,90,000) for Apex Precision Assemblies is 4 days past due. A follow-up message thread is already open on WhatsApp Business, while INV-10479 (₹4,80,000) is due in 4 days.",
    suggestedAction: "Send a polite reminder with payment link for INV-10482",
    humanApprovalNote: "Suggested by Finance Copilot — requires finance team review before sending.",
    metrics: [
      { label: "Expected Receipts", value: "₹14,20,000", tone: "blue" },
      { label: "Past Due", value: "₹5,90,000", tone: "amber" },
      { label: "Due Soon", value: "₹4,80,000", tone: "violet" },
    ],
    rows: [
      { ref: "INV-10482", detail: "Apex Precision Assemblies · 4 days past due", amount: "₹5,90,000", state: "Past Due" },
      { ref: "INV-10479", detail: "Verma Industrial Supply · Due in 4 days", amount: "₹4,80,000", state: "Review Needed" },
    ],
  },
  {
    id: "reconciliation-review",
    question: "Which transactions require reconciliation review?",
    tag: "GST & Bank Reconciliation",
    summary: "1 supplier bill is missing in GSTR-2B and 1 statement entry from WhatsApp is flagged.",
    aiAnalysis:
      "Out of 43 purchase records, 42 match GSTR-2B. Supplier Bill #882 (PO-319, ₹48,500) from Deccan Polymer Works is absent from GSTR-2B, impacting ₹8,730 in illustrative ITC.",
    suggestedAction: "Request updated GST filing confirmation from Deccan Polymer Works",
    humanApprovalNote: "AI-assisted exception check — accounting sign-off remains with your team.",
    metrics: [
      { label: "Matched Records", value: "42 / 43", tone: "blue" },
      { label: "Exceptions", value: "1 Flagged", tone: "amber" },
      { label: "Statement Intake", value: "Email + WhatsApp", tone: "violet" },
    ],
    rows: [
      { ref: "Bill #882", detail: "Deccan Polymer Works · Missing in GSTR-2B", amount: "₹48,500", state: "Exception" },
      { ref: "STMT-901", detail: "Email PDF statement · Matched to INV-10482", amount: "₹5,90,000", state: "AI-Matched" },
    ],
  },
  {
    id: "cash-requirements",
    question: "What upcoming cash requirements should we examine?",
    tag: "Cash & Payables Outlook",
    summary: "₹6,85,000 in upcoming supplier payables against ₹14,20,000 in expected receipts.",
    aiAnalysis:
      "Illustrative net cash position stands at ₹7,35,000. Prioritising collection on INV-10482 (₹5,90,000) keeps liquidity comfortable ahead of Bill #879 (₹2,14,000) and Bill #874 (₹4,22,500).",
    suggestedAction: "Review upcoming payables schedule alongside INV-10482 collection",
    humanApprovalNote: "Illustrative cash simulation — all payment approvals stay human-controlled.",
    metrics: [
      { label: "Net Cash (Illustrative)", value: "₹7,35,000", tone: "blue" },
      { label: "Upcoming Payables", value: "₹6,85,000", tone: "neutral" },
      { label: "Expected Receipts", value: "₹14,20,000", tone: "violet" },
    ],
    rows: [
      { ref: "Bill #879", detail: "Metro Freight & Carriers · Due 24 Oct", amount: "₹2,14,000", state: "Reviewed" },
      { ref: "Bill #874", detail: "Shakti Metal Forgings · Due 29 Oct", amount: "₹4,22,500", state: "Scheduled" },
    ],
  },
];

export const VERIFIED_INTEGRATIONS = [
  {
    id: "tally",
    name: "Tally",
    category: "Accounting System",
    summary: "Works alongside Tally so invoices, ledgers, and compliance workflows stay coordinated without replacing your accounting core.",
  },
  {
    id: "zoho",
    name: "Zoho",
    category: "Business & Accounting",
    summary: "Coordinates with supported Zoho setups to bring receivables, payables, and operational approvals into one view.",
  },
  {
    id: "sap",
    name: "SAP",
    category: "Enterprise ERP",
    summary: "Supports growing teams running SAP by connecting upstream approvals, document intelligence, and exception reviews.",
  },
  {
    id: "payg",
    name: "PayG",
    category: "Payment Coordination",
    summary: "Supports payment link workflows and receipt tracking connected to your customer-to-cash records.",
  },
  {
    id: "email",
    name: "Email",
    category: "Statement & Document Intake",
    summary: "Ingests bank statements, supplier bills, and customer correspondence directly into structured review queues.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    category: "Communication & Intake",
    summary: "Captures bank statements and invoices shared over WhatsApp Business while keeping customer payment follow-ups contextual.",
  },
];
