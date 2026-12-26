import { useEffect, useState } from "react";
import { FlowoneEyebrow } from "./FlowoneEyebrow";

interface NarrativeTopProps {
  onTalkToTeam: () => void;
  activeChapter: string;
}

const CHAPTERS = [
  { id: "gn-hero", label: "Foundation" },
  { id: "gn-complexity", label: "Complexity" },
  { id: "gn-transaction", label: "Connection" },
  { id: "gn-launch-scale", label: "Growth" },
  { id: "gn-intelligence", label: "Intelligence" },
] as const;

const PATHWAY_NODES = [
  { id: "customers", label: "Customers", detail: "Orders, terms, and GSTIN context" },
  { id: "invoices", label: "Invoices", detail: "Structured GST-ready billing" },
  { id: "expenses", label: "Expenses", detail: "Vendor bills & spend capture" },
  { id: "cash", label: "Cash information", detail: "Expected receipts vs. payables" },
  { id: "gst", label: "GST workflows", detail: "Books vs. GSTR-2B review" },
] as const;

const COMPLEXITY_STEPS = [
  {
    id: 0,
    title: "Step 1 — Customer payments",
    body: "Outstanding invoices and follow-ups become more demanding.",
    stateLabel: "RECEIVABLES FRICTION",
    summary: "Payment reminders scatter across email threads and WhatsApp chats without due-date visibility.",
  },
  {
    id: 1,
    title: "Step 2 — Suppliers and expenses",
    body: "Vendor transactions, purchase requirements and spending increase.",
    stateLabel: "SPEND FRAGMENTATION",
    summary: "Bills arrive in different formats, making duplicate checks and approvals harder to coordinate.",
  },
  {
    id: 2,
    title: "Step 3 — GST and reconciliation",
    body: "Financial records and compliance workflows require more attention.",
    stateLabel: "RECONCILIATION LOAD",
    summary: "Checking Books against GSTR-2B and statement entries consumes days every month.",
  },
  {
    id: 3,
    title: "Step 4 — Financial visibility",
    body: "Information distributed across different tools becomes harder to review together.",
    stateLabel: "FRAGMENTED CLARITY",
    summary: "Founders lack a single view connecting open invoices, vendor payables, and cash position.",
  },
] as const;

const TXN_STAGES = [
  {
    stage: "Stage 1 — Customer order",
    ref: "SO-10482",
    amount: "₹5,90,000",
    status: "Order Confirmed",
    detail: "A commercial order is logged with customer GSTIN, line items, and payment terms.",
  },
  {
    stage: "Stage 2 — Invoice",
    ref: "INV-10482 (from SO-10482)",
    amount: "₹5,90,000",
    status: "Invoice Issued",
    detail: "The order converts into a structured tax invoice without re-entering customer or item details.",
  },
  {
    stage: "Stage 3 — Receivables",
    ref: "INV-10482 · Net 30",
    amount: "₹5,90,000 Open",
    status: "Due Date Tracked",
    detail: "Finance sees the open receivable, due date, and review context in the shared workspace.",
  },
  {
    stage: "Stage 4 — Collections and payment",
    ref: "INV-10482",
    amount: "₹5,90,000 Received",
    status: "Follow-Up & Receipt",
    detail: "Polite reminder dispatched via WhatsApp Business / Email; customer payment receipt is recorded.",
  },
  {
    stage: "Stage 5 — Reconciliation",
    ref: "INV-10482 · Statement Match",
    amount: "₹5,90,000 Matched",
    status: "AI-Assisted Recon",
    detail: "Bank statement arrives via Email or WhatsApp; AI-assisted reconciliation matches it for human review.",
  },
  {
    stage: "Stage 6 — Financial visibility",
    ref: "INV-10482 · Settled",
    amount: "₹5,90,000 Realised",
    status: "Visible in Cash View",
    detail: "The settled transaction updates expected vs. realised cash information across the financial view.",
  },
] as const;

export function NarrativeHeroAndChapters({ onTalkToTeam, activeChapter }: NarrativeTopProps) {
  const [activePathIdx, setActivePathIdx] = useState(0);
  const [complexityIdx, setComplexityIdx] = useState(0);
  const [txnIdx, setTxnIdx] = useState(0);

  // Scroll-linked step activation via IntersectionObserver (no scroll hijacking)
  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cIdx = entry.target.getAttribute("data-complexity-idx");
          if (cIdx !== null) setComplexityIdx(Number(cIdx));
          const tIdx = entry.target.getAttribute("data-txn-idx");
          if (tIdx !== null) setTxnIdx(Number(tIdx));
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    document.querySelectorAll("[data-complexity-idx], [data-txn-idx]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentComplexity = COMPLEXITY_STEPS[complexityIdx];
  const currentTxn = TXN_STAGES[txnIdx];

  return (
    <>
      {/* CHAPTER PROGRESS BAR */}
      <nav className="gn-chapter-nav" aria-label="Narrative chapter progress">
        <div className="gn-container gn-chapter-nav-inner">
          <span className="gn-mono" style={{ fontSize: "0.7rem", color: "var(--gn-muted)", whiteSpace: "nowrap" }}>
            THE GROWTH NARRATIVE
          </span>
          <div className="gn-chapter-pills">
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className={`gn-chapter-pill ${activeChapter === ch.id ? "is-active" : ""}`}
              >
                {ch.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO — EVERY BUSINESS STARTS SOMEWHERE */}
      <section className="gn-hero" id="gn-hero" aria-labelledby="gn-hero-title">
        <div className="gn-container">
          <div style={{ maxWidth: "920px" }}>
            <FlowoneEyebrow badge="STARTUPS" title="FLOWONE FOR STARTUPS" />
            <h1 id="gn-hero-title" className="gn-h1">
              Build your business.
              <br />
              Not financial complexity.
            </h1>
            <p className="gn-lead">
              Connect your finance, operations and compliance workflows from the beginning. Start with what your
              business needs today and introduce more capabilities as you grow.
            </p>
            <div className="gn-actions">
              <button type="button" className="gn-btn-primary" onClick={onTalkToTeam}>
                <span>Talk to our team</span>
                <span aria-hidden="true">→</span>
              </button>
              <a href="#gn-complexity" className="gn-btn-secondary">
                <span>Explore the journey</span>
              </a>
            </div>
          </div>

          <div className="gn-pathway-stage" role="region" aria-label="Connected startup financial pathway">
            <svg viewBox="0 0 1000 64" fill="none" style={{ width: "100%", height: "48px" }} aria-hidden="true">
              <path d="M20 32 H980" stroke="#DCE3EC" strokeWidth="2" />
              <path
                d={`M20 32 H${120 + activePathIdx * 215}`}
                stroke="#185FA5"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {[100, 300, 500, 700, 900].map((cx, idx) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={32}
                  r={idx === activePathIdx ? 8 : 5}
                  fill={idx <= activePathIdx ? "#185FA5" : "#FFFFFF"}
                  stroke="#185FA5"
                  strokeWidth="2"
                />
              ))}
            </svg>

            <div className="gn-pathway-nodes">
              {PATHWAY_NODES.map((node, idx) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActivePathIdx(idx)}
                  aria-pressed={activePathIdx === idx}
                  className={`gn-pathway-node ${activePathIdx === idx ? "is-active" : ""}`}
                >
                  <strong style={{ display: "block", fontSize: "0.92rem", color: "var(--gn-ink)" }}>
                    {node.label}
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--gn-muted)" }}>{node.detail}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER TWO — GROWTH CHANGES EVERYTHING */}
      <section className="gn-section gn-bg-porcelain" id="gn-complexity" aria-labelledby="gn-complexity-heading">
        <div className="gn-container">
          <div style={{ maxWidth: "740px", marginBottom: "2.5rem" }}>
            <FlowoneEyebrow badge="COMPLEXITY" title="GROWTH CHANGES EVERYTHING" />
            <h2 id="gn-complexity-heading" className="gn-h2">
              More business. More moving parts.
            </h2>
            <p className="gn-lead">
              As customers, suppliers and transactions increase, disconnected financial processes can make it harder to
              maintain visibility and coordination.
            </p>
          </div>

          <div className="gn-story-grid">
            <div className="gn-story-steps">
              {COMPLEXITY_STEPS.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  data-complexity-idx={step.id}
                  aria-pressed={complexityIdx === step.id}
                  onClick={() => setComplexityIdx(step.id)}
                  className={`gn-step-btn ${complexityIdx === step.id ? "is-active" : ""}`}
                >
                  <strong style={{ display: "block", fontSize: "1rem", marginBottom: "0.25rem" }}>
                    {step.title}
                  </strong>
                  <span className="gn-body">{step.body}</span>
                </button>
              ))}
            </div>

            <div className="gn-story-sticky">
              <div className="gn-canvas-card" aria-live="polite">
                <span className="gn-mono" style={{ fontSize: "0.72rem", color: "var(--gn-blue)", display: "block", marginBottom: "0.5rem" }}>
                  {currentComplexity.stateLabel}
                </span>
                <h3 className="gn-h3">{currentComplexity.title}</h3>
                <p className="gn-lead" style={{ marginBottom: "1.25rem" }}>
                  {currentComplexity.summary}
                </p>
                <div className="gn-kv-row">
                  <span>Manual handoffs</span>
                  <strong className="gn-mono">Increased coordination effort</strong>
                </div>
                <div className="gn-kv-row">
                  <span>Unified flow alternative</span>
                  <strong className="gn-mono" style={{ color: "var(--gn-blue)" }}>
                    Connected in one context
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER THREE — THE CONNECTED TRANSACTION */}
      <section className="gn-section gn-bg-white" id="gn-transaction" aria-labelledby="gn-txn-heading">
        <div className="gn-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
            <div style={{ maxWidth: "740px" }}>
              <FlowoneEyebrow badge="CONNECTION" title="THE CONNECTED TRANSACTION" />
              <h2 id="gn-txn-heading" className="gn-h2">
                One transaction. One connected journey.
              </h2>
            </div>
            <a href="#gn-foundations" className="gn-mono" style={{ fontSize: "0.78rem", color: "var(--gn-blue)", fontWeight: 600 }}>
              Skip to next section ↓
            </a>
          </div>

          <div className="gn-story-grid">
            <div className="gn-story-steps">
              {TXN_STAGES.map((item, idx) => (
                <button
                  key={item.stage}
                  type="button"
                  data-txn-idx={idx}
                  aria-pressed={txnIdx === idx}
                  onClick={() => setTxnIdx(idx)}
                  className={`gn-step-btn ${txnIdx === idx ? "is-active" : ""}`}
                >
                  <strong style={{ display: "block", fontSize: "0.98rem", marginBottom: "0.2rem" }}>
                    {item.stage}
                  </strong>
                  <span className="gn-body" style={{ fontSize: "0.88rem" }}>
                    {item.detail}
                  </span>
                </button>
              ))}
            </div>

            <div className="gn-story-sticky">
              <div className="gn-canvas-card" aria-live="polite">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                  <span className="gn-mono" style={{ fontSize: "0.72rem", color: "var(--gn-blue)" }}>
                    ILLUSTRATIVE TRANSACTION · SO-10482
                  </span>
                  <span className="gn-mono" style={{ fontSize: "0.7rem", color: "var(--gn-muted)" }}>
                    Stage {txnIdx + 1} of {TXN_STAGES.length}
                  </span>
                </div>
                <h3 className="gn-h3">{currentTxn.stage}</h3>
                <p className="gn-body" style={{ color: "var(--gn-graphite)", marginBottom: "1.25rem" }}>
                  {currentTxn.detail}
                </p>

                <div className="gn-kv-row">
                  <span>Reference</span>
                  <strong className="gn-mono">{currentTxn.ref}</strong>
                </div>
                <div className="gn-kv-row">
                  <span>Amount</span>
                  <strong className="gn-mono">{currentTxn.amount}</strong>
                </div>
                <div className="gn-kv-row">
                  <span>Workflow State</span>
                  <strong className="gn-mono" style={{ color: "var(--gn-blue)" }}>
                    {currentTxn.status}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
