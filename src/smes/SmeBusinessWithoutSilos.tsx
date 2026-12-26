import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { SmeFHeroAndSilos } from "./components/SmeFHeroAndSilos";
import { SmeFWorkingCapitalAndRecon } from "./components/SmeFWorkingCapitalAndRecon";
import { SmeFOpsAiAndTeams } from "./components/SmeFOpsAiAndTeams";
import { SmeFSystemsAndBottom } from "./components/SmeFSystemsAndBottom";
import "./sme-f.css";

export default function SmeBusinessWithoutSilos() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "AI Finance Automation for Indian SMEs | flowOne (Business Without Silos)";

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
    <div className="smef-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <SmeFHeroAndSilos onDemo={openDemo} />
        <SmeFWorkingCapitalAndRecon />
        <SmeFOpsAiAndTeams />
        <SmeFSystemsAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
