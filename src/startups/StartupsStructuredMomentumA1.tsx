import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo";
import { FinalFooter } from "../FinalHomepage";
import { StartupsHeroA1 } from "./components/StartupsHeroA1";
import { StartupChallenges } from "./components/StartupChallenges";
import { FinancialFoundationsBentoA1 } from "./components/FinancialFoundationsBentoA1";
import { GrowthJourney } from "./components/GrowthJourney";
import { EcosystemIntegrations } from "./components/EcosystemIntegrations";
import { FinanceCopilotDemo } from "./components/FinanceCopilotDemo";
import { StartupJourneysAndBottom } from "./components/StartupJourneysAndBottom";
import "./startups-structured-momentum.css";
import "./startups-a1.css";

export default function StartupsStructuredMomentumA1() {
  const [demoOpen, setDemoOpen] = useState(false);

  const openDemo = () => setDemoOpen(true);
  const closeDemo = () => setDemoOpen(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Finance Automation for Indian Startups | flowOne (A.1)";

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute("content") ?? "";
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Connect finance, receivables, GST, expenses and AI-assisted workflows as your startup grows. Explore flowOne's unified finance operations platform.";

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
    <div className="sm-page sm-a1">
      <WebsiteHeader onDemo={openDemo} />

      <main id="main-content">
        <StartupsHeroA1 onTalkToTeam={openDemo} />
        <StartupChallenges />
        <FinancialFoundationsBentoA1 />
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
