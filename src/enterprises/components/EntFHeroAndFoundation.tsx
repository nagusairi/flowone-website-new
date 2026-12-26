import React from "react";
import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  OperationalRelationshipsDiagram,
  PrecisionMonolithHero,
} from "../../components/enterprise-visuals/PrecisionMonolithVisuals";

interface EntFHeroAndFoundationProps {
  onOpenDemo: (intent?: string) => void;
}

const FOUNDATION_PILLARS = [
  {
    code: "01",
    domain: "Receivables & Credit",
    detail:
      "Track customer credit exposure, overdue ageing, and structured collection follow-ups alongside dispatch and billing.",
    scope: "Customer-to-Cash",
  },
  {
    code: "02",
    domain: "Procurement & Payables",
    detail:
      "Coordinate purchase orders, goods receipt notes, and vendor bill verification before payment release.",
    scope: "Procure-to-Pay",
  },
  {
    code: "03",
    domain: "Inventory & Warehouse",
    detail:
      "Maintain stock movement visibility across locations so working capital and fulfilment stay aligned.",
    scope: "Stock Control",
  },
  {
    code: "04",
    domain: "GST & Reconciliation",
    detail:
      "Match GSTR-2B records, books, and uploaded bank statements to surface discrepancies before filing.",
    scope: "Compliance",
  },
  {
    code: "05",
    domain: "Executive Oversight",
    detail:
      "Surface cash positions, pending approvals, and operational exceptions in one verifiable institutional record.",
    scope: "Intelligence",
  },
];

export const EntFHeroAndFoundation: React.FC<EntFHeroAndFoundationProps> = ({ onOpenDemo }) => {
  return (
    <>
      {/* 1. HERO — Financial clarity at enterprise scale */}
      <section className="entf-hero" aria-labelledby="entf-hero-heading">
        <div className="entf-container">
          <div className="entf-hero-grid">
            <div>
              <FlowoneEyebrow badge="ENTERPRISE" title="flowOne for Enterprises" />
              <h1 id="entf-hero-heading" className="entf-display entf-hero-title">
                Financial clarity.
                <br />
                <span style={{ color: "var(--entf-cobalt)" }}>At enterprise scale.</span>
              </h1>
              <p className="entf-lead">
                A unified finance operations platform for connected businesses, complex workflows and
                informed enterprise decisions.
              </p>
              <div className="entf-actions">
                <button
                  type="button"
                  className="entf-btn-primary"
                  onClick={() => onOpenDemo("Enterprise Variation F — Hero CTA")}
                >
                  Discuss your enterprise requirements
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <a href="#entf-foundation" className="entf-btn-secondary">
                  Explore the platform
                </a>
              </div>
            </div>

            <div>
              <PrecisionMonolithHero />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ENTERPRISE PROPOSITION */}
      <section className="entf-section entf-section--porcelain" aria-labelledby="entf-prop-heading">
        <div className="entf-container">
          <div className="entf-prop-grid">
            <div>
              <FlowoneEyebrow badge="DISCIPLINE" title="Institutional Discipline" />
              <h2 id="entf-prop-heading" className="entf-display entf-h2">
                Precision is built into the structure.
              </h2>
            </div>
            <div>
              <p className="entf-lead">
                Large operating businesses rarely lack data. They lack a single, dependable
                structure that connects commercial commitments, physical inventory, GST compliance,
                and financial ledgers without forcing an ERP replacement.
              </p>
            </div>
          </div>

          <div className="entf-prop-list">
            <div>
              <span className="entf-mono" style={{ fontSize: "0.75rem", color: "var(--entf-cobalt)" }}>
                01 / CONTINUITY
              </span>
              <h3 className="entf-prop-item-title">Works alongside existing ERPs</h3>
              <p className="entf-body">
                Connect Tally, Zoho Books, SAP, and spreadsheet workflows into one governed
                operational layer.
              </p>
            </div>
            <div>
              <span className="entf-mono" style={{ fontSize: "0.75rem", color: "var(--entf-cobalt)" }}>
                02 / TRACEABILITY
              </span>
              <h3 className="entf-prop-item-title">Every number retains its context</h3>
              <p className="entf-body">
                Link every receivable, payable, and tax entry back to the underlying order,
                approval, and document.
              </p>
            </div>
            <div>
              <span className="entf-mono" style={{ fontSize: "0.75rem", color: "var(--entf-violet)" }}>
                03 / JUDGEMENT
              </span>
              <h3 className="entf-prop-item-title">Intelligence with human sign-off</h3>
              <p className="entf-body">
                AI highlights exceptions and reconciliation gaps while finance leaders retain final
                approval authority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONNECTED FINANCIAL FOUNDATION */}
      <section
        id="entf-foundation"
        className="entf-section"
        aria-labelledby="entf-foundation-heading"
      >
        <div className="entf-container">
          <FlowoneEyebrow badge="FOUNDATION" title="Connected Financial Foundation" />
          <h2 id="entf-foundation-heading" className="entf-display entf-h2">
            Five operational disciplines. One ledger of record.
          </h2>
          <p className="entf-lead">
            Instead of stitching together disconnected tools for collections, procurement, stock,
            and GST, flowOne establishes one structured operational fabric.
          </p>

          <div className="entf-table-wrap" role="table" aria-label="Connected financial foundation">
            <div className="entf-table-row entf-table-row--head" role="row">
              <div role="columnheader">Index</div>
              <div role="columnheader">Discipline</div>
              <div role="columnheader">Operational Scope</div>
              <div role="columnheader">Flow Domain</div>
            </div>
            {FOUNDATION_PILLARS.map((item) => (
              <div key={item.code} className="entf-table-row" role="row">
                <div
                  className="entf-mono"
                  role="cell"
                  style={{ fontSize: "0.85rem", color: "var(--entf-cobalt)", fontWeight: 600 }}
                >
                  {item.code}
                </div>
                <div role="cell" style={{ fontSize: "1.125rem", fontWeight: 700 }}>
                  {item.domain}
                </div>
                <div role="cell" className="entf-body">
                  {item.detail}
                </div>
                <div
                  role="cell"
                  className="entf-mono"
                  style={{ fontSize: "0.8rem", color: "var(--entf-graphite)" }}
                >
                  {item.scope}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OPERATIONAL VISIBILITY */}
      <section className="entf-section entf-section--porcelain" aria-labelledby="entf-vis-heading">
        <div className="entf-container">
          <div className="entf-rel-grid">
            <div>
              <FlowoneEyebrow badge="VISIBILITY" title="Operational Visibility" />
              <h2 id="entf-vis-heading" className="entf-display entf-h2">
                See how every commitment affects cash.
              </h2>
              <p className="entf-body">
                When procurement, inventory, sales, and accounting operate in separate systems,
                leadership only sees the financial impact after month-end close.
              </p>
              <p className="entf-body" style={{ marginTop: "1rem" }}>
                flowOne maps these operational relationships continuously so finance controllers can
                inspect working capital commitments before obligations fall due.
              </p>
            </div>
            <div>
              <OperationalRelationshipsDiagram />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
