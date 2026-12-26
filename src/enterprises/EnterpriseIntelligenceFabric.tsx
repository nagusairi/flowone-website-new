import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { EntBHeroAndStack } from "./components/EntBHeroAndStack";
import { EntBLayersAndLedger } from "./components/EntBLayersAndLedger";
import { EntBGovernanceAiAndRoles } from "./components/EntBGovernanceAiAndRoles";
import { EntBCloseSecurityAndBottom } from "./components/EntBCloseSecurityAndBottom";
import "./enterprise-b.css";

export default function EnterpriseIntelligenceFabric() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "Enterprise Financial Operations and Intelligence Platform | flowOne (The Enterprise Intelligence Fabric)";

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
    <div className="entb-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <EntBHeroAndStack onDemo={openDemo} />
        <EntBLayersAndLedger />
        <EntBGovernanceAiAndRoles />
        <EntBCloseSecurityAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
