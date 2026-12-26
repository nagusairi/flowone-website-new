import { FlowoneEyebrow } from "./FlowoneEyebrow";
import {
  DocumentIntelligenceDashboard,
  FinancialOverviewDashboard,
  GstReconciliationDashboard,
  ProcurementPayablesDashboard,
  ReceivablesCollectionsDashboard,
} from "../../components/startup-visuals/StartupDashboards";
import { CashOutlookBarChart } from "../../components/startup-visuals/StartupChartsAndDiagrams";

export function BeyondWorkflowScenes() {
  return (
    <>
      {/* SECTION 04: FINANCIAL CLARITY IN FOCUS */}
      <section className="sf-section sf-section--ice">
        <div className="sf-container">
          <div className="sf-reading" style={{ marginBottom: "2.25rem" }}>
            <FlowoneEyebrow badge="Financial Clarity" title="Know Where You Stand" />
            <h2 className="sf-display sf-h2">Know where you stand.</h2>
            <p className="sf-lead">
              Bring receivables, payables, cash information and financial insights together to
              support better business decisions.
            </p>
          </div>

          <div className="sf-split">
            <FinancialOverviewDashboard />
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <CashOutlookBarChart />
              <p style={{ margin: 0, fontSize: "0.92rem", color: "#4B5563" }}>
                Illustrative numbers shown for conceptual clarity. Actual visibility reflects your
                connected ledgers and statement intake.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: MAKE EVERY WORKFLOW COUNT (3 ART-DIRECTED SCENES) */}
      <section className="sf-section">
        <div className="sf-container" style={{ display: "flex", flexDirection: "column", gap: "5rem" }}>
          {/* Scene A */}
          <div className="sf-split">
            <div className="sf-reading">
              <FlowoneEyebrow badge="Scene 01" title="Customer Payments" />
              <h2 className="sf-display sf-h2">Stay ahead of receivables.</h2>
              <p className="sf-lead">
                Follow each invoice from dispatch to due date, keep customer payment conversations
                in context, and prioritise collections without manual spreadsheet chasing.
              </p>
            </div>
            <ReceivablesCollectionsDashboard />
          </div>

          {/* Scene B */}
          <div className="sf-split sf-split--reverse">
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <ProcurementPayablesDashboard />
              <GstReconciliationDashboard />
            </div>
            <div className="sf-reading">
              <FlowoneEyebrow badge="Scene 02" title="Spending & Compliance" />
              <h2 className="sf-display sf-h2">Stay organised as your business grows.</h2>
              <p className="sf-lead">
                Connect supplier invoices, procurement approvals, and Books vs. GSTR-2B exception
                reviews so compliance issues are caught before filing deadlines.
              </p>
            </div>
          </div>

          {/* Scene C */}
          <div className="sf-split">
            <div className="sf-reading">
              <FlowoneEyebrow badge="Scene 03" title="Financial Documents" />
              <h2 className="sf-display sf-h2">Reduce repetitive document work.</h2>
              <p className="sf-lead">
                Use AI-powered document intelligence to extract supplier bill fields, match
                purchase orders, and route records to a clear human review state.
              </p>
            </div>
            <DocumentIntelligenceDashboard />
          </div>
        </div>
      </section>
    </>
  );
}
