import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo";
import { FinalFooter } from "../FinalHomepage";
import { ArchHeroAndChallenge } from "./components/ArchHeroAndChallenge";
import { ArchFoundationIndex } from "./components/ArchFoundationIndex";
import { ArchLayersAndIntelligence } from "./components/ArchLayersAndIntelligence";
import { ArchBottomSections } from "./components/ArchBottomSections";
import "./startups-c.css";

export default function StartupsArchitecturalPrecision() {
  const [demoOpen, setDemoOpen] = useState(false);

  const openDemo = () => setDemoOpen(true);
  const closeDemo = () => setDemoOpen(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Finance Automation for Indian Startups | flowOne (Architectural Precision)";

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
    <div className="ap-page">
      <WebsiteHeader onDemo={openDemo} />

      <main id="main-content">
        <ArchHeroAndChallenge onTalkToTeam={openDemo} />
        <ArchFoundationIndex />
        <ArchLayersAndIntelligence />
        <ArchBottomSections onOpenDemo={openDemo} />
      </main>

      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={closeDemo} />
    </div>
  );
}
