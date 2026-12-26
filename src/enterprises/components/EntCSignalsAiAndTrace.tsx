import { SignalPropagationAtlas } from "../../components/enterprise-visuals/EnterpriseAtlasDiagrams";
import {
  EnterpriseCloseAndGstLedgers,
  EnterpriseExecutiveBrief,
} from "../../components/enterprise-visuals/EnterpriseBriefAndLedgers";

const TRACE_ROUTE = [
  "Business Activity (SO-8841 / PO-4410)",
  "Source Document (GRN / Statement PDF)",
  "Invoice (ENT-INV-9041 / AP-7741)",
  "Financial Record (Tally / Zoho / SAP)",
  "Reconciliation (Email / WhatsApp Intake)",
  "Controller Review & Sign-Off",
];

export function EntCSignalsAiAndTrace() {
  return (
    <>
      {/* THE RIPPLE EFFECT OF FINANCIAL SIGNALS */}
      <section className="entc-section">
        <div className="entc-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Signal Propagation</span>
            <h2 className="entc-display entc-h2">
              One signal can change the wider business picture.
            </h2>
          </div>
          <SignalPropagationAtlas />
        </div>
      </section>

      {/* AI-ASSISTED ENTERPRISE INTELLIGENCE */}
      <section className="entc-section entc-section--porcelain">
        <div className="entc-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <span className="ent-mono-label">Contextual AI Layer</span>
            <h2 className="entc-display entc-h2">Find meaning in connected information.</h2>
            <p className="entc-lead" style={{ marginBottom: 0 }}>
              AI Finance Copilot, AI Credit Analyst, Collections Agent, Procurement Assistant,
              Document Intelligence, and predictive insights support review while leaving
              authorization with your teams.
            </p>
          </div>
          <EnterpriseExecutiveBrief />
        </div>
      </section>

      {/* TRACEABILITY ACROSS FINANCIAL OPERATIONS */}
      <section className="entc-section">
        <div className="entc-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "1.75rem" }}>
            <span className="ent-mono-label">Cartographic Traceability</span>
            <h2 className="entc-display entc-h2">Follow the context behind the financial record.</h2>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
            {TRACE_ROUTE.map((step, idx) => (
              <span key={step} className="ent-tag">
                0{idx + 1}. {step}
              </span>
            ))}
          </div>

          <EnterpriseCloseAndGstLedgers />
        </div>
      </section>
    </>
  );
}
