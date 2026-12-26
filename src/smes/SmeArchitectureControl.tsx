import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { SmeCHeroAndFragmentation } from "./components/SmeCHeroAndFragmentation";
import { SmeCWorkingCapitalAndControl } from "./components/SmeCWorkingCapitalAndControl";
import { SmeCOpsStackAndAi } from "./components/SmeCOpsStackAndAi";
import { SmeCSystemsAndBottom } from "./components/SmeCSystemsAndBottom";
import "./sme-c.css";

export default function SmeArchitectureControl() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "AI Finance Automation for Indian SMEs | flowOne (The Architecture of Control)";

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
    <div className="smec-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <SmeCHeroAndFragmentation onDemo={openDemo} />
        <SmeCWorkingCapitalAndControl />
        <SmeCOpsStackAndAi />
        <SmeCSystemsAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
