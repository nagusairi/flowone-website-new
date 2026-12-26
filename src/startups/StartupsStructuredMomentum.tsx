import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo";
import { FinalFooter } from "../FinalHomepage";
import { StartupsHero } from "./components/StartupsHero";
import { StartupChallenges } from "./components/StartupChallenges";
import { FinancialFoundationsBento } from "./components/FinancialFoundationsBento";
import { GrowthJourney } from "./components/GrowthJourney";
import { EcosystemIntegrations } from "./components/EcosystemIntegrations";
import { FinanceCopilotDemo } from "./components/FinanceCopilotDemo";
import { StartupJourneysAndBottom } from "./components/StartupJourneysAndBottom";
import "./startups-structured-momentum.css";

export default function StartupsStructuredMomentum() {
  const [demoOpen, setDemoOpen] = useState(false);

  const openDemo = () => setDemoOpen(true);
  const closeDemo = () => setDemoOpen(false);

  // Set page-level SEO title, meta description, and dev/preview noindex protection
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Finance Automation for Indian Startups | flowOne";

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute("content") ?? "";
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Connect finance, receivables, GST, expenses and AI-assisted workflows as your startup grows. Explore flowOne's unified finance operations platform.";

    // Protect experimental variation from indexing in dev/preview
    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const createdRobots = !robotsMeta;
    const prevRobots = robotsMeta?.getAttribute("content") ?? "";
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = "noindex, nofollow";

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.content = prevDesc;
      if (robotsMeta) {
        if (createdRobots) robotsMeta.remove();
        else robotsMeta.content = prevRobots;
      }
    };
  }, []);

  return (
    <div className="sm-page">
      <WebsiteHeader onDemo={openDemo} />

      <main id="main-content">
        <StartupsHero onTalkToTeam={openDemo} />
        <StartupChallenges />
        <FinancialFoundationsBento />
        <GrowthJourney />
        <EcosystemIntegrations />
        <FinanceCopilotDemo />
        <StartupJourneysAndBottom onOpenDemo={openDemo} />
      </main>

      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={closeDemo} />
    </div>
  );
}
