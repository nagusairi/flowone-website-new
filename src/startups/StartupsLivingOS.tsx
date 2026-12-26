import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo";
import { FinalFooter } from "../FinalHomepage";
import { OSHeroWorkspace } from "./components/OSHeroWorkspace";
import { OSPlatformAndWorkflow } from "./components/OSPlatformAndWorkflow";
import { OSSimulatorsAndFinder } from "./components/OSSimulatorsAndFinder";
import { OSBottomSections } from "./components/OSBottomSections";
import "./startups-e.css";

export default function StartupsLivingOS() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Customer payments",
    "Cash visibility",
  ]);

  const openDemo = () => setDemoOpen(true);
  const closeDemo = () => setDemoOpen(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Finance Automation for Indian Startups | flowOne (The Living Financial OS)";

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
    <div className="os-page">
      <WebsiteHeader onDemo={openDemo} />

      <main id="main-content">
        <OSHeroWorkspace onTalkToTeam={openDemo} />
        <OSPlatformAndWorkflow />
        <OSSimulatorsAndFinder
          selectedInterests={selectedInterests}
          onChangeInterests={setSelectedInterests}
          onDiscussRecommendations={openDemo}
        />
        <OSBottomSections selectedInterests={selectedInterests} onOpenDemo={openDemo} />
      </main>

      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={closeDemo} />
    </div>
  );
}
