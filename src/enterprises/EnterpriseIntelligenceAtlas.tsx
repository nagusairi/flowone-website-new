import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { EntCHeroAndTerritories } from "./components/EntCHeroAndTerritories";
import { EntCTerrainGovAndStack } from "./components/EntCTerrainGovAndStack";
import { EntCSignalsAiAndTrace } from "./components/EntCSignalsAiAndTrace";
import { EntCIntegrationsEvalAndBottom } from "./components/EntCIntegrationsEvalAndBottom";
import "./enterprise-c.css";

export default function EnterpriseIntelligenceAtlas() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "Enterprise Finance Operations and Automation | flowOne (The Intelligence Atlas)";

    let robots = document.querySelector('meta[name="robots"]');
    let created = false;
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
      created = true;
    }
    const prevContent = robots.getAttribute("content") || "";
    robots.setAttribute("content", "noindex, nofollow");

    return () => {
      document.title = prevTitle;
      if (created && robots && robots.parentNode) {
        robots.parentNode.removeChild(robots);
      } else if (robots) {
        robots.setAttribute("content", prevContent);
      }
    };
  }, []);

  const openDemo = () => setDemoOpen(true);

  return (
    <div className="entc-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <EntCHeroAndTerritories onDemo={openDemo} />
        <EntCTerrainGovAndStack />
        <EntCSignalsAiAndTrace />
        <EntCIntegrationsEvalAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
