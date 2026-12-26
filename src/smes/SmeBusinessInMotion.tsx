import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { SmeBHeroAndFlowBreaks } from "./components/SmeBHeroAndFlowBreaks";
import { SmeBWorkingCapitalAndC2C } from "./components/SmeBWorkingCapitalAndC2C";
import { SmeBReconOpsAndAi } from "./components/SmeBReconOpsAndAi";
import { SmeBSystemsIndustriesAndBottom } from "./components/SmeBSystemsIndustriesAndBottom";
import "./sme-b.css";

export default function SmeBusinessInMotion() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "AI Finance Automation for Indian SMEs | flowOne (The Business in Motion)";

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
    <div className="smeb-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <SmeBHeroAndFlowBreaks onDemo={openDemo} />
        <SmeBWorkingCapitalAndC2C />
        <SmeBReconOpsAndAi />
        <SmeBSystemsIndustriesAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
