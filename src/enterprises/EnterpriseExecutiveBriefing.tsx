import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { EntHeroAndChallenge } from "./components/EntHeroAndChallenge";
import { EntGovernanceAndOps } from "./components/EntGovernanceAndOps";
import { EntBriefAiAndIntegration } from "./components/EntBriefAiAndIntegration";
import { EntCollabCloseSecurityAndBottom } from "./components/EntCollabCloseSecurityAndBottom";
import "./enterprise-a.css";

export default function EnterpriseExecutiveBriefing() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "Enterprise Finance Operations and Automation | flowOne (The Executive Briefing)";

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
    <div className="enta-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <EntHeroAndChallenge onDemo={openDemo} />
        <EntGovernanceAndOps />
        <EntBriefAiAndIntegration />
        <EntCollabCloseSecurityAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
