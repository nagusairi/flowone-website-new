import { FlowoneEyebrow } from "../../startups/components/FlowoneEyebrow";
import {
  SmeCopilotSimulation,
  SmeSolutionFinder,
} from "../../components/sme-visuals/SmeDashboards";

interface AiFinderProps {
  onInterestsChange: (interests: string[]) => void;
}

export function SmeEAiFinderAndConnect({ onInterestsChange }: AiFinderProps) {
  return (
    <>
      {/* SECTION 08: THE AI FINANCE COPILOT */}
      <section className="smee-section smee-section--ice">
        <div className="smee-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Simulated Copilot" title="The AI Finance Copilot" />
            <h2 className="smee-display smee-h2">Ask better financial questions.</h2>
            <p className="smee-lead" style={{ marginBottom: 0 }}>
              Explore predefined scenarios below. All responses are local simulations that
              distinguish AI-assisted analysis from human-approved actions.
            </p>
          </div>
          <SmeCopilotSimulation />
        </div>
      </section>

      {/* SECTION 09: PERSONALIZED SME SOLUTION FINDER */}
      <section className="smee-section">
        <div className="smee-wrap">
          <div style={{ maxWidth: "740px", marginBottom: "2rem" }}>
            <FlowoneEyebrow badge="Solution Finder" title="Find Your Starting Point" />
            <h2 className="smee-display smee-h2">Find the right starting point for your business.</h2>
            <p className="smee-lead" style={{ marginBottom: 0 }}>
              Your selections stay local in your browser and generate a rules-based starting guide.
            </p>
          </div>
          <SmeSolutionFinder onInterestsChange={onInterestsChange} />
        </div>
      </section>

      {/* SECTION 10: CONNECTED COMMUNICATION */}
      <section className="smee-section smee-section--porcelain">
        <div className="smee-wrap">
          <div className="smee-split">
            <div>
              <FlowoneEyebrow badge="flowOne Connect" title="Connected Communication" />
              <h2 className="smee-display smee-h2">
                Keep financial conversations connected to the work.
              </h2>
              <p className="smee-lead">
                Link customer emails, WhatsApp Business threads, supporting documents, and review
                tasks directly to open invoices and supplier bills. Confirmed WhatsApp Coexistence
                supports using the same business number with both the Business App and API, subject
                to onboarding requirements.
              </p>
            </div>
            <div className="sme-card">
              <div className="sme-card-head">
                <div>
                  <span className="sme-kicker">Communication Timeline · Illustrative</span>
                  <h4 className="sme-card-title">INV-20418 · Mahalaxmi Auto Ancillaries</h4>
                </div>
                <span className="sme-pill-badge">flowOne Connect</span>
              </div>
              <div className="sme-rows">
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">01 · Email Dispatch</div>
                    <div className="sme-row-sub">GST Invoice INV-20418 (₹6,80,000) sent with PayG link</div>
                  </div>
                  <span className="sme-pill-badge">Sent</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">02 · WhatsApp Business</div>
                    <div className="sme-row-sub">Customer shared NEFT UTR for ₹4,00,000 partial payment</div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--violet">Linked</span>
                </div>
                <div className="sme-row">
                  <div>
                    <div className="sme-row-title">03 · Internal Review Task</div>
                    <div className="sme-row-sub">AR Lead allocated receipt; ₹2,80,000 follow-up scheduled</div>
                  </div>
                  <span className="sme-pill-badge sme-pill-badge--amber">Open</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
