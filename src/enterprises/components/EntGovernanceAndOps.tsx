import { EnterpriseGovernanceMatrix } from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";

const DOMAINS = [
  {
    domain: "Revenue & Cash",
    summary: "Coordinate credit, receivables ageing, collections, and cash visibility.",
    items: [
      { name: "Customer-to-Cash", href: "/solutions/customer-to-cash/" },
      { name: "Credit Management", href: "/solutions/credit-management/" },
      { name: "Receivables & Collections", href: "/solutions/receivables/" },
      { name: "Cash & Banking", href: "/solutions/cash-and-banking/" },
    ],
  },
  {
    domain: "Expenditure & Operations",
    summary: "Align purchasing commitments, vendor bills, stock visibility, and expenses.",
    items: [
      { name: "Procurement", href: "/solutions/procure-to-pay/" },
      { name: "Accounts Payable", href: "/solutions/accounts-payable/" },
      { name: "Vendor Management", href: "/solutions/vendor-management/" },
      { name: "Inventory & Warehouse", href: "/solutions/inventory-intelligence/" },
      { name: "Asset & Expense Management", href: "/solutions/expense-management/" },
    ],
  },
  {
    domain: "Financial Control",
    summary: "Strengthen ledger review, statement matching, GST exceptions, and month-end close.",
    items: [
      { name: "Accounting Hub", href: "/platform/accounting-hub/" },
      { name: "Financial Close", href: "/solutions/financial-close/" },
      { name: "Bank Reconciliation", href: "/solutions/bank-reconciliation/" },
      { name: "GST & Compliance", href: "/solutions/gst-compliance/" },
    ],
  },
];

export function EntGovernanceAndOps() {
  return (
    <>
      {/* CHAPTER — ENTERPRISE FINANCIAL GOVERNANCE */}
      <section id="governance" className="enta-chapter">
        <div className="enta-wrap">
          <div className="enta-double-page" style={{ marginBottom: "2.25rem" }}>
            <div>
              <span className="enta-kicker">Governance & Controls</span>
              <h2 className="enta-display enta-h2">
                Bring control closer to every financial decision.
              </h2>
            </div>
            <p className="enta-lead" style={{ marginBottom: 0 }}>
              Connect workflow approvals, master data management, configurable forms, financial
              controls, audit context, task management, and identity and access management around
              every transaction.
            </p>
          </div>

          <EnterpriseGovernanceMatrix />
        </div>
      </section>

      {/* CHAPTER — CONNECTED FINANCIAL OPERATIONS */}
      <section id="financial-operations" className="enta-chapter enta-chapter--porcelain">
        <div className="enta-wrap">
          <div style={{ maxWidth: "740px" }}>
            <span className="enta-kicker">Operating Domains</span>
            <h2 className="enta-display enta-h2">Finance is not a department in isolation.</h2>
          </div>

          <div className="enta-tabular-domains">
            {DOMAINS.map((row) => (
              <div key={row.domain} className="enta-domain-row">
                <div>
                  <h3 className="enta-display enta-h3">{row.domain}</h3>
                  <p style={{ margin: 0, color: "#374151", lineHeight: 1.6 }}>{row.summary}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                  {row.items.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      style={{
                        padding: "0.55rem 1rem",
                        border: "1px solid #DCE3EC",
                        background: "#FFFFFF",
                        color: "#101828",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      {item.name} →
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
