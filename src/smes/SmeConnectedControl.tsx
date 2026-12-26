import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { SmeHeroAndReality } from "./components/SmeHeroAndReality";
import { SmeBentoAndC2C } from "./components/SmeBentoAndC2C";
import { SmeReconOpsAndAi } from "./components/SmeReconOpsAndAi";
import { SmeSystemsIndustriesAndBottom } from "./components/SmeSystemsIndustriesAndBottom";
import "./sme-a.css";

export default function SmeConnectedControl() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "AI Finance Automation for Indian SMEs | flowOne (Connected Control)";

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
    <div className="sme-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <SmeHeroAndReality onDemo={openDemo} />
        <SmeBentoAndC2C />
        <SmeReconOpsAndAi />
        <SmeSystemsIndustriesAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
