import {
  SmeCopilotSimulation,
  SmePayablesCard,
} from "../../components/sme-visuals/SmeDashboards";
import { SME_INVENTORY_ITEMS } from "../../data/illustrative-sme-data/smeDataset";

export function SmeFOpsAiAndTeams() {
  return (
    <>
      {/* PROCUREMENT AND INVENTORY */}
      <section className="smef-section">
        <div className="smef-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <h2 className="smef-display smef-h2">
              Connect what you buy, what you hold and what you owe.
            </h2>
            <p className="smef-lead" style={{ marginBottom: 0 }}>
              Purchase order → Goods receipt → Inventory → Supplier invoice → Payables. See
              warehouse stock ageing alongside supplier commitments.
            </p>
          </div>

          <div className="smef-split">
            <div className="sme-card">
              <div className="sme-card-head">
                <div>
                  <span className="sme-kicker">Warehouse & Stock · Illustrative</span>
                  <h3 className="sme-card-title">₹34,50,000 Inventory Visibility</h3>
                </div>
                <span className="sme-pill-badge sme-pill-badge--amber">1 Slow Moving</span>
              </div>
              <div className="sme-rows">
                {SME_INVENTORY_ITEMS.map((item) => (
                  <div key={item.sku} className="sme-row">
                    <div>
                      <div className="sme-row-title">{item.name}</div>
                      <div className="sme-row-sub">
                        {item.warehouse} · {item.daysOnHand} · {item.value}
                      </div>
                    </div>
                    <span
                      className={`sme-pill-badge ${
                        item.status === "Healthy" ? "" : "sme-pill-badge--amber"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <SmePayablesCard />
          </div>
        </div>
      </section>

      {/* AI INTELLIGENCE */}
      <section className="smef-section smef-section--lavender">
        <div className="smef-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <h2 className="smef-display smef-h2">See what needs your attention.</h2>
            <p className="smef-lead" style={{ marginBottom: 0 }}>
              Explore illustrative Copilot queries grounded in our demonstration dataset. All
              recommendations require human review.
            </p>
          </div>
          <SmeCopilotSimulation />
        </div>
      </section>

      {/* CONNECTED TEAMS */}
      <section className="smef-section">
        <div className="smef-wrap">
          <div className="smef-split">
            <div>
              <h2 className="smef-display smef-h2">Bring conversations closer to transactions.</h2>
              <p className="smef-lead">
                Connect finance, collections, procurement, customers, and suppliers through Email,
                WhatsApp Business, portals, notes, shared documents, and collaborative tasks in
                flowOne Connect.
              </p>
              <div
                style={{
                  background: "#EAF3FC",
                  border: "1px solid #CFE2F7",
                  borderRadius: "12px",
                  padding: "1rem 1.25rem",
                  fontSize: "0.94rem",
                  lineHeight: 1.6,
                  color: "#1F2937",
                }}
              >
                <strong style={{ color: "#185FA5" }}>WhatsApp Coexistence:</strong> Use the same
                WhatsApp Business number with both the Business App and API, subject to applicable
                onboarding eligibility and setup requirements.
              </div>
            </div>

            <div className="sme-card">
              <div className="sme-rows">
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">Customer Portal & WhatsApp Business</div>
                    <div className="sme-row-sub">
                      INV-20418 reminder linked to NEFT UTR confirmation
                    </div>
                  </div>
                  <span className="sme-pill-badge">Collections</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">Supplier Portal & Email</div>
                    <div className="sme-row-sub">
                      BILL-4412 GSTR-2B variance thread linked to AP hold
                    </div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--amber">Procurement</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">Internal Notes & Tasks</div>
                    <div className="sme-row-sub">
                      Controller and AR Lead aligned on month-end close checklist
                    </div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--violet">Finance Team</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
