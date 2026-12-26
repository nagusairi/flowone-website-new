import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { BeyondHeroAndComplexity } from "./components/BeyondHeroAndComplexity";
import { BeyondWorkflowScenes } from "./components/BeyondWorkflowScenes";
import { BeyondGrowthAndIntelligence } from "./components/BeyondGrowthAndIntelligence";
import { BeyondBottomSections } from "./components/BeyondBottomSections";
import "./startups-f.css";

export default function StartupsBeyondCanvas() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "flowOne for Startups — Beyond the Canvas (Experimental)";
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
    <div className="sf-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <BeyondHeroAndComplexity onDemo={openDemo} />
        <BeyondWorkflowScenes />
        <BeyondGrowthAndIntelligence />
        <BeyondBottomSections onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
