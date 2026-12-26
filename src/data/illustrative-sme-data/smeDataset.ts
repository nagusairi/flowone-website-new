/**
 * Centralized Illustrative Indian SME Dataset for flowOne for SMEs
 * All figures, entities, and transactions are illustrative examples only.
 */

export const SME_META = {
  companyName: "Bharati Industrial Components Pvt. Ltd. (Illustrative)",
  disclaimer: "Illustrative SME simulation — not actual customer metrics.",
  currency: "INR",
};

export const SME_OVERVIEW_METRICS = {
  receivablesTotal: "₹48,60,000",
  overdueTotal: "₹11,40,000",
  cashPosition: "₹26,80,000",
  upcomingPayables: "₹19,25,000",
  inventoryValue: "₹34,50,000",
  gstMatched: "118 / 122",
  gstExceptions: 4,
};

export const SME_RECEIVABLES_AGEING = [
  { bucket: "Current", amount: 2480000, formatted: "₹24,80,000", pct: 51 },
  { bucket: "1–30 Days", amount: 1240000, formatted: "₹12,40,000", pct: 26 },
  { bucket: "31–60 Days", amount: 720000, formatted: "₹7,20,000", pct: 15 },
  { bucket: "60+ Days", amount: 420000, formatted: "₹4,20,000", pct: 8 },
];

export const SME_INVOICES = [
  {
    id: "INV-20418",
    orderId: "SO-8841",
    customer: "Mahalaxmi Auto Ancillaries",
    amount: "₹6,80,000",
    dueStatus: "18 days past due",
    creditLimit: "₹15,00,000",
    exposure: "₹11,20,000",
    channel: "WhatsApp Business",
    priority: "High Priority",
  },
  {
    id: "INV-20412",
    orderId: "SO-8835",
    customer: "Kaveri Engineering Distributors",
    amount: "₹4,60,000",
    dueStatus: "9 days past due",
    creditLimit: "₹12,00,000",
    exposure: "₹7,90,000",
    channel: "Email",
    priority: "Follow-up Due",
  },
  {
    id: "INV-20405",
    orderId: "SO-8829",
    customer: "Surya Precision Systems",
    amount: "₹8,40,000",
    dueStatus: "Due in 5 days",
    creditLimit: "₹20,00,000",
    exposure: "₹8,40,000",
    channel: "Email",
    priority: "Scheduled",
  },
];

export const SME_PAYABLES = [
  {
    id: "BILL-4419",
    poId: "PO-1904",
    supplier: "Hindalco Alloys & Strips",
    amount: "₹8,90,000",
    dueDate: "24 Oct",
    gstState: "Matched in GSTR-2B",
    approvalState: "Approved for Review",
  },
  {
    id: "BILL-4412",
    poId: "PO-1898",
    supplier: "Narmada Industrial Fasteners",
    amount: "₹3,45,000",
    dueDate: "26 Oct",
    gstState: "Missing in GSTR-2B",
    approvalState: "Hold — GST Exception",
  },
  {
    id: "BILL-4406",
    poId: "PO-1891",
    supplier: "Western Logistics & Freight",
    amount: "₹6,90,000",
    dueDate: "29 Oct",
    gstState: "Matched in GSTR-2B",
    approvalState: "Scheduled",
  },
];

export const SME_GST_RECORDS = [
  {
    ref: "BILL-4412 · Narmada Industrial Fasteners",
    booksVal: "₹3,45,000 (ITC ₹62,100)",
    gstr2bVal: "Not reflected in GSTR-2B",
    state: "Exception",
  },
  {
    ref: "BILL-4409 · Deccan Packaging Solutions",
    booksVal: "₹1,18,000 (ITC ₹21,240)",
    gstr2bVal: "₹1,08,000 (Taxable mismatch)",
    state: "Mismatch",
  },
  {
    ref: "BILL-4419 · Hindalco Alloys & Strips",
    booksVal: "₹8,90,000 (ITC ₹1,60,200)",
    gstr2bVal: "Matched exact",
    state: "Matched",
  },
];

export const SME_BANK_RECON_ITEMS = [
  {
    id: "BNK-701",
    source: "Email Statement (PDF)",
    narration: "RTGS/MAHALAXMI-AUTO/20418-PART",
    amount: "₹4,00,000",
    state: "AI-Matched (Partial)",
    ref: "INV-20418",
  },
  {
    id: "BNK-702",
    source: "WhatsApp Business Statement",
    narration: "NEFT/UNIDENTIFIED-UTR-99214",
    amount: "₹1,85,000",
    state: "Needs Review",
    ref: "Unassigned Credit",
  },
  {
    id: "BNK-703",
    source: "Email Statement (PDF)",
    narration: "RTGS/HINDALCO-ALLOYS/4419",
    amount: "₹8,90,000",
    state: "AI-Matched",
    ref: "BILL-4419",
  },
];

export const SME_INVENTORY_ITEMS = [
  {
    sku: "RM-SS304-01",
    name: "SS-304 Cold Rolled Sheet (2mm)",
    warehouse: "Chakan Plant A",
    value: "₹14,20,000",
    daysOnHand: "68 days",
    status: "Slow Moving",
  },
  {
    sku: "FG-VALVE-88",
    name: "Hydraulic Manifold Block V8",
    warehouse: "Chakan Plant A",
    value: "₹11,80,000",
    daysOnHand: "19 days",
    status: "Healthy",
  },
  {
    sku: "RM-BRASS-14",
    name: "Forged Brass Coupling 25mm",
    warehouse: "Ahmedabad Depot",
    value: "₹8,50,000",
    daysOnHand: "7 days",
    status: "Reorder Review",
  },
];

export const SME_CLOSE_ITEMS = [
  { item: "Sales & Receivables Cut-off (Tally Ledger)", owner: "AR Lead", status: "Completed" },
  { item: "GSTR-2B Exception Resolution (4 bills)", owner: "Tax & GST Team", status: "In Review" },
  { item: "Email / WhatsApp Bank Statement Matching", owner: "Finance Controller", status: "1 Unresolved" },
  { item: "Inventory Valuation & Slow-Moving Review", owner: "Operations Head", status: "Pending Sign-off" },
];

export const SME_COPILOT_SCENARIOS = [
  {
    id: "overdue-invoices",
    question: "Which overdue invoices require attention?",
    tag: "Receivables & Collections",
    analysis:
      "INV-20418 (₹6,80,000, Mahalaxmi Auto Ancillaries) is 18 days past due with a partial ₹4,00,000 receipt spotted in your Email bank statement. INV-20412 (₹4,60,000) is 9 days past due.",
    suggestedAction: "Confirm partial settlement on INV-20418 and send balance reminder via WhatsApp Business.",
    humanNote: "AI-assisted priority — finance team approves all customer communications.",
    metrics: [
      { label: "Total Overdue", value: "₹11,40,000" },
      { label: "Top Account", value: "₹6,80,000" },
      { label: "Partial Match Found", value: "₹4,00,000" },
    ],
  },
  {
    id: "gst-exceptions",
    question: "Which GST records contain exceptions?",
    tag: "GST & GSTR-2B Review",
    analysis:
      "4 of 122 purchase records have GSTR-2B variances. BILL-4412 (Narmada Industrial Fasteners, ₹3,45,000) is missing from GSTR-2B, placing ₹62,100 in illustrative ITC under review.",
    suggestedAction: "Trigger supplier GST compliance follow-up for BILL-4412 and BILL-4409 before GSTR-3B.",
    humanNote: "Suggested exception workflow — tax team validates before filing.",
    metrics: [
      { label: "Matched Records", value: "118 / 122" },
      { label: "Flagged Bills", value: "4 Bills" },
      { label: "ITC Under Review", value: "₹83,340" },
    ],
  },
  {
    id: "bank-recon",
    question: "Which bank transactions require reconciliation review?",
    tag: "Bank Statement Intake",
    analysis:
      "From Email PDF and WhatsApp Business statements, BNK-702 (₹1,85,000 credit, UTR-99214) has no matching remittance advice, while BNK-701 partially matches INV-20418.",
    suggestedAction: "Request remittance details from customer for UTR-99214 and confirm partial match.",
    humanNote: "Statement intake via Email/WhatsApp — ledger posting requires controller approval.",
    metrics: [
      { label: "Statements Parsed", value: "Email + WhatsApp" },
      { label: "Unresolved Items", value: "1 Entry" },
      { label: "Unassigned Value", value: "₹1,85,000" },
    ],
  },
  {
    id: "cash-commitments",
    question: "Which upcoming commitments affect cash planning?",
    tag: "Cash & Payables",
    analysis:
      "₹19,25,000 in supplier bills are due over the next 7 days against ₹26,80,000 recorded cash. Holding BILL-4412 (₹3,45,000) pending GSTR-2B resolution preserves short-term liquidity.",
    suggestedAction: "Prioritise collections on INV-20412 alongside scheduled Hindalco payout.",
    humanNote: "Illustrative cash simulation — all payment approvals remain human-controlled.",
    metrics: [
      { label: "Recorded Cash", value: "₹26,80,000" },
      { label: "7-Day Payables", value: "₹19,25,000" },
      { label: "Held on GST Hold", value: "₹3,45,000" },
    ],
  },
  {
    id: "inventory-review",
    question: "Which inventory records need further review?",
    tag: "Inventory Intelligence",
    analysis:
      "RM-SS304-01 holds ₹14,20,000 at 68 days on hand (slow moving), while RM-BRASS-14 (Ahmedabad Depot) is down to 7 days of stock.",
    suggestedAction: "Review upcoming SS-304 production schedule before placing new sheet orders.",
    humanNote: "Operational signal — procurement team confirms reorder quantities.",
    metrics: [
      { label: "Total Stock Value", value: "₹34,50,000" },
      { label: "Slow-Moving Capital", value: "₹14,20,000" },
      { label: "Low Stock SKUs", value: "1 SKU" },
    ],
  },
];

export const SME_INTEGRATIONS = [
  {
    id: "tally",
    name: "Tally",
    role: "Core Accounting & GST Ledgers",
    detail:
      "flowOne works alongside Tally to coordinate receivables, payables, GST exception reviews, and operational approvals. Exact sync scope, Tally edition, and data-transfer rules are configured to your setup.",
  },
  {
    id: "zoho",
    name: "Zoho",
    role: "Business & Accounting Workflows",
    detail:
      "Connects supported Zoho Books and business workflows with upstream procurement, collections, and document intelligence.",
  },
  {
    id: "sap",
    name: "SAP",
    role: "Enterprise & Mid-Market ERP",
    detail:
      "Supports growing SMEs running SAP by adding connected receivables follow-ups, supplier bill reviews, and AI-assisted exception tracking.",
  },
  {
    id: "payg",
    name: "PayG",
    role: "Payment Collection Links",
    detail:
      "Pairs invoice reminders with PayG payment links so customer collections stay tied to open receivables.",
  },
  {
    id: "email",
    name: "Email",
    role: "Statement & Invoice Intake",
    detail:
      "Receives bank statements (PDF), supplier bills, and customer remittance advice directly into structured review queues.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    role: "Coexistence & Collection Workflows",
    detail:
      "Supports WhatsApp Coexistence (using the same business number with WhatsApp Business App and API, subject to onboarding eligibility) for statement intake and customer follow-ups.",
  },
];
