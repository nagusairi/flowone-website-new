import { FlowoneEyebrow } from "./FlowoneEyebrow";

const INTEGRATIONS = [
  { name: "Tally", role: "Accounting & Ledger Sync" },
  { name: "Zoho", role: "Finance & Business Records" },
  { name: "SAP", role: "Enterprise ERP Coexistence" },
  { name: "PayG", role: "Payment Rails" },
  { name: "Email", role: "Invoice & Statement Intake" },
  { name: "WhatsApp Business", role: "Reminders & Statement Intake" },
] as const;

export function EcosystemIntegrations() {
  return (
    <section className="sm-section sm-bg-white" id="integrations" aria-labelledby="integrations-heading">
      <div className="sm-container">
        <div className="sm-integ-layout">
          <div className="sm-integ-diagram" aria-label="Supported ecosystem connections">
            <div className="sm-arch-header">
              <span className="sm-arch-title">Connected Architecture</span>
              <span className="sm-arch-badge">Supported Systems</span>
            </div>

            <div className="sm-integ-list">
              {INTEGRATIONS.map((item) => (
                <div key={item.name} className="sm-integ-node">
                  <span className="sm-integ-name">{item.name}</span>
                  <span className="sm-integ-role">{item.role}</span>
                </div>
              ))}
            </div>

            <div className="sm-integ-hub">
              <div>
                <strong style={{ display: "block", fontSize: "0.95rem", color: "var(--sm-ink)" }}>
                  flowOne Unified Operations Layer
                </strong>
                <span style={{ fontSize: "0.82rem", color: "var(--sm-muted)" }}>
                  Email &amp; WhatsApp statement intake → AI-assisted reconciliation → Human-reviewed posting
                </span>
              </div>
              <span className="sm-status-pill is-blue">Coexists with your ERP</span>
            </div>
          </div>

          <div className="sm-integ-copy">
            <FlowoneEyebrow badge="ECOSYSTEM" title="CONNECTED ECOSYSTEM" />
            <h2 id="integrations-heading" className="sm-h2">
              Your existing systems. More connected workflows.
            </h2>
            <p className="sm-lead" style={{ marginBottom: "1rem" }}>
              flowOne works alongside supported accounting, business and communication systems, helping finance and
              operational workflows work together.
            </p>
            <p className="sm-body">
              Rather than replacing your accounting software, flowOne connects operational context, document intake,
              collections, and reconciliation around your existing setup. Specific integration requirements depend on
              your business setup and accounting configuration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
