import { useEffect, useRef, useState } from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import { CashConversionCycleSimulator } from "../../components/sme-visuals/SmeDashboards";

const JOURNEY_STAGES = [
  {
    id: "procurement",
    step: "01",
    title: "Procurement",
    summary: "Goods purchased for ₹4,00,000 (PO-1904) creating a supplier commitment.",
    detail:
      "Procurement decisions create financial responsibilities before any customer revenue is collected.",
    metricLabel: "Supplier Commitment",
    metricValue: "₹4,00,000",
    stateBadge: "PO-1904 Logged",
  },
  {
    id: "inventory",
    step: "02",
    title: "Inventory",
    summary: "Goods enter illustrative stock records at Chakan Plant A.",
    detail:
      "While stock sits in the warehouse, ₹4,00,000 of working capital is committed to inventory.",
    metricLabel: "Committed Stock Value",
    metricValue: "₹4,00,000",
    stateBadge: "In Stock",
  },
  {
    id: "sales",
    step: "03",
    title: "Sales",
    summary: "Goods sold on credit for ₹5,00,000 (SO-8841 / INV-20418).",
    detail:
      "Simplified illustrative example excluding GST, overheads, and other costs; the difference is not actual business profit.",
    metricLabel: "Billed Credit Sale",
    metricValue: "₹5,00,000",
    stateBadge: "Invoice Issued",
  },
  {
    id: "receivables",
    step: "04",
    title: "Receivables",
    summary: "Outstanding customer invoice for ₹5,00,000 awaits settlement.",
    detail:
      "Recorded revenue and received cash are different—capital remains tied up until the customer pays.",
    metricLabel: "Open Receivable",
    metricValue: "₹5,00,000",
    stateBadge: "Awaiting Payment",
  },
  {
    id: "collections",
    step: "05",
    title: "Collections",
    summary: "Contextual follow-up via WhatsApp Business & Email leads to recorded receipt.",
    detail:
      "Structured reminders keep payment conversations tied to the invoice (software supports follow-up without guaranteeing payment).",
    metricLabel: "Recorded Receipt",
    metricValue: "₹5,00,000",
    stateBadge: "Receipt Logged",
  },
  {
    id: "reconciliation",
    step: "06",
    title: "Reconciliation",
    summary: "Bank statement received via Email or WhatsApp undergoes AI-assisted matching.",
    detail:
      "Matched statement entry is routed to an explicit human review state before final ledger confirmation.",
    metricLabel: "Statement Intake",
    metricValue: "Email / WhatsApp",
    stateBadge: "Human Review State",
  },
  {
    id: "visibility",
    step: "07",
    title: "Financial Visibility",
    summary: "Reconciled transaction updates the illustrative working capital overview.",
    detail:
      "Finance leaders see procurement, inventory, receivables, and reconciled cash in one connected view.",
    metricLabel: "Cycle Status",
    metricValue: "Complete",
    stateBadge: "Visible in Overview",
  },
];

export function SmeDJourneyAndCcc() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-stage-idx"));
            if (!Number.isNaN(idx)) {
              setActiveStageIdx(idx);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeStage = JOURNEY_STAGES[activeStageIdx] || JOURNEY_STAGES[0];

  return (
    <>
      {/* CHAPTER 01: THE WORKING CAPITAL JOURNEY */}
      <section id="ch-capital" className="smed-section">
        <div className="smed-wrap">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            <div style={{ maxWidth: "740px" }}>
              <FlowoneEyebrow badge="Chapter 01 · Illustrative" title="The Working Capital Journey" />
              <h2 className="smed-display smed-h2">Follow the money through your business.</h2>
              <p className="smed-lead" style={{ marginBottom: 0 }}>
                Illustrative simplified B2B scenario: ₹4,00,000 purchase → ₹5,00,000 credit sale
                (excludes GST and overheads; difference does not represent actual profit).
              </p>
            </div>
            <a href="#ch-inventory" className="smed-btn-secondary">
              Skip to Cash Conversion Cycle ↓
            </a>
          </div>

          <div className="smed-split">
            <div className="smed-sticky">
              <div className="sme-card" style={{ background: "#F6F9FD" }}>
                <div className="sme-card-head">
                  <div>
                    <span className="sme-kicker">
                      Stage {activeStage.step} of 07 · Illustrative Journey
                    </span>
                    <h3 className="sme-card-title" style={{ fontSize: "20px" }}>
                      {activeStage.title}
                    </h3>
                  </div>
                  <span className="sme-pill-badge">{activeStage.stateBadge}</span>
                </div>

                <div className="sme-kpi" style={{ marginBottom: "12px" }}>
                  <div className="sme-kpi-label">{activeStage.metricLabel}</div>
                  <div className="sme-kpi-val" style={{ color: "#185FA5", fontSize: "22px" }}>
                    {activeStage.metricValue}
                  </div>
                </div>

                <p style={{ margin: "0 0 8px", fontWeight: 700, color: "#101828" }}>
                  {activeStage.summary}
                </p>
                <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "#374151" }}>
                  {activeStage.detail}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {JOURNEY_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-stage-idx={idx}
                  type="button"
                  aria-pressed={idx === activeStageIdx}
                  className={`smed-story-step ${
                    idx === activeStageIdx ? "smed-story-step--active" : ""
                  }`}
                  onClick={() => setActiveStageIdx(idx)}
                >
                  <div className="sme-kicker">
                    Stage {st.step} · {st.title}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "1rem", margin: "0.2rem 0" }}>
                    {st.summary}
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "#4B5563" }}>{st.detail}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 02: THE CASH CONVERSION CYCLE */}
      <section id="ch-inventory" className="smed-section smed-section--ice">
        <div className="smed-wrap">
          <div className="smed-split">
            <div>
              <FlowoneEyebrow badge="Chapter 02 · Interactive" title="Cash Conversion Cycle" />
              <h2 className="smed-display smed-h2">
                Understand how long capital moves through your business.
              </h2>
              <p className="smed-lead">
                Adjust Days Inventory Outstanding (DIO), Days Sales Outstanding (DSO), and Days
                Payable Outstanding (DPO) locally to see how operational timing shapes your Cash
                Conversion Cycle.
              </p>
              <p style={{ margin: 0, fontSize: "0.92rem", color: "#4B5563", lineHeight: 1.6 }}>
                This educational simulator does not constitute financial advice, does not recommend
                delaying supplier payments, and makes no guarantee of specific cycle reductions.
              </p>
            </div>
            <CashConversionCycleSimulator />
          </div>
        </div>
      </section>
    </>
  );
}
