import { useState } from "react";
import {
  ConnectedBusinessLandscapeDiagram,
  SmeIntegrationDiagram,
} from "../../components/sme-visuals/SmeDiagrams";
import { SME_INTEGRATIONS } from "../../data/illustrative-sme-data/smeDataset";

interface BottomProps {
  onDemo: () => void;
}

const INDUSTRIES = [
  {
    id: "manufacturing",
    label: "Manufacturing",
    copy: "Connect procurement, inventory, supplier obligations, financial controls and receivables.",
    href: "/industries/manufacturing/",
  },
  {
    id: "wholesale",
    label: "Wholesale and Distribution",
    copy: "Manage customer credit, outstanding balances, collection priorities and stock visibility.",
    href: "/industries/wholesale-distribution/",
  },
  {
    id: "trading",
    label: "Trading",
    copy: "Gain connected visibility into purchases, sales, payables, receivables and cash.",
    href: "/industries/trading/",
  },
];

const STARTING_POINTS = [
  "Receivables and collections",
  "GST reconciliation",
  "Cash and banking",
  "Procurement and payables",
  "Inventory intelligence",
  "Financial controls",
];

const FAQS = [
  {
    q: "How does flowOne help Indian SMEs?",
    a: "flowOne connects receivables, collections, cash visibility, procurement, inventory, GST reconciliation, and communication workflows in one unified finance operations platform.",
  },
  {
    q: "Can flowOne work alongside Tally?",
    a: "Yes. flowOne works alongside Tally as well as supported Zoho and SAP setups, with exact integration scope confirmed for your environment.",
  },
  {
    q: "Does flowOne replace my accounting software?",
    a: "No. flowOne is designed to strengthen operational and financial control alongside the accounting or ERP systems your business already uses.",
  },
  {
    q: "Can flowOne help manage outstanding customer payments?",
    a: "Yes. Track invoice ageing, monitor credit exposure, coordinate WhatsApp Business and Email follow-ups, and match recorded receipts to open invoices.",
  },
  {
    q: "Can flowOne support GST reconciliation?",
    a: "Yes. Compare purchase registers against GSTR-2B, highlight missing or mismatched invoices, and coordinate supplier follow-ups before filing.",
  },
  {
    q: "How does flowOne handle bank statement reconciliation?",
    a: "Bank statements received via Email or WhatsApp Business undergo AI-assisted matching against open invoices and bills, with unmatched items routed for controller review.",
  },
  {
    q: "Can we begin with selected modules?",
    a: "Yes. You can start with the capabilities your business needs most today and expand modularly as requirements evolve.",
  },
  {
    q: "How is flowOne pricing determined?",
    a: "Pricing depends on your active workflows, transaction volumes, and integration scope. Visit the pricing page or speak with our team.",
  },
];

export function SmeFSystemsAndBottom({ onDemo }: BottomProps) {
  const [selectedInt, setSelectedInt] = useState(SME_INTEGRATIONS[0].id);
  const [selectedInd, setSelectedInd] = useState(INDUSTRIES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentInt = SME_INTEGRATIONS.find((i) => i.id === selectedInt) || SME_INTEGRATIONS[0];
  const currentInd = INDUSTRIES.find((i) => i.id === selectedInd) || INDUSTRIES[0];

  return (
    <>
      {/* EXISTING SYSTEMS */}
      <section className="smef-section smef-section--porcelain">
        <div className="smef-wrap">
          <h2 className="smef-display smef-h2">Connects to the systems your team already uses.</h2>
          <div className="smef-pill-bar" role="group" aria-label="SME Integrations">
            {SME_INTEGRATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === selectedInt}
                className={`smef-pill ${item.id === selectedInt ? "smef-pill--active" : ""}`}
                onClick={() => setSelectedInt(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="smef-split">
            <SmeIntegrationDiagram selectedId={selectedInt} />
            <div className="sme-card">
              <span className="sme-kicker">{currentInt.role}</span>
              <h3 className="smef-display smef-h3">{currentInt.name}</h3>
              <p style={{ margin: "0 0 1.25rem", lineHeight: 1.65, color: "#374151" }}>
                {currentInt.detail}
              </p>
              <a href="/integrations/" className="smef-btn-secondary">
                Explore integrations →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BUILT FOR THE WAY YOUR BUSINESS OPERATES */}
      <section className="smef-section">
        <div className="smef-wrap">
          <h2 className="smef-display smef-h2">Built for the way your business operates.</h2>
          <div className="smef-pill-bar" role="tablist" aria-label="SME Industries">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={ind.id === selectedInd}
                className={`smef-pill ${ind.id === selectedInd ? "smef-pill--active" : ""}`}
                onClick={() => setSelectedInd(ind.id)}
              >
                {ind.label}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "#F6F9FD",
              border: "1px solid #DCE3EC",
              borderRadius: "16px",
              padding: "2rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div style={{ maxWidth: "680px" }}>
              <h3 className="smef-display smef-h3">{currentInd.label}</h3>
              <p style={{ margin: 0, fontSize: "1.05rem", lineHeight: 1.6, color: "#374151" }}>
                {currentInd.copy}
              </p>
            </div>
            <a href={currentInd.href} className="smef-btn-secondary">
              Explore {currentInd.label} →
            </a>
          </div>
        </div>
      </section>

      {/* GROW WITHOUT UNNECESSARY COMPLEXITY */}
      <section className="smef-section smef-section--ice">
        <div className="smef-wrap">
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #DCE3EC",
              borderRadius: "18px",
              padding: "clamp(2rem, 4vw, 3.25rem)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "2rem",
            }}
          >
            <div style={{ maxWidth: "700px" }}>
              <h2 className="smef-display smef-h2">Start where you need. Expand when you&apos;re ready.</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1rem" }}>
                {STARTING_POINTS.map((sp) => (
                  <span key={sp} className="sme-pill-badge">
                    {sp}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <a href="/pricing/" className="smef-btn-primary">
                Explore pricing →
              </a>
              <button type="button" className="smef-btn-secondary" onClick={onDemo}>
                Talk to our team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER PHILOSOPHY */}
      <section className="smef-section smef-section--soft">
        <div className="smef-wrap">
          <div className="smef-split">
            <div>
              <h2 className="smef-display smef-h2">
                Passionate about solving problems. Not selling plans.
              </h2>
              <p className="smef-lead" style={{ marginBottom: 0 }}>
                flowOne is focused on practical engineering for genuine SME business challenges,
                connected operations, and long-term customer value.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1rem" }}>
              <img
                src="/assets/founder-man.jpg"
                alt="flowOne Co-founder"
                style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "14px", border: "1px solid #DCE3EC" }}
              />
              <img
                src="/assets/founder-woman.jpg"
                alt="flowOne Co-founder"
                style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "14px", border: "1px solid #DCE3EC" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="smef-section">
        <div className="smef-wrap">
          <h2 className="smef-display smef-h2">Frequently asked questions.</h2>
          <div className="smef-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="smef-faq-item">
                  <button
                    type="button"
                    className="smef-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ color: "#185FA5", fontSize: "1.2rem" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`smef-faq-panel ${isOpen ? "smef-faq-panel--open" : ""}`}>
                    <div className="smef-faq-inner">
                      <p className="smef-faq-answer">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION */}
      <section className="smef-closing">
        <div className="smef-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2.25rem" }}>
            <h2 className="smef-display smef-h2">One business. One connected view.</h2>
            <p className="smef-lead">
              Bring financial operations together and give your teams the visibility they need to
              move forward with confidence.
            </p>
            <div className="smef-cta-row">
              <button type="button" className="smef-btn-primary" onClick={onDemo}>
                Start a conversation →
              </button>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="smef-btn-secondary"
              >
                WhatsApp our team
              </a>
            </div>
          </div>

          <ConnectedBusinessLandscapeDiagram />
        </div>
      </section>
    </>
  );
}
